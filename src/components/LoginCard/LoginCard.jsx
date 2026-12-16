"use client";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useResolvedTheme } from "@/hooks/useResolvedTheme";
import {
  login as authLogin,
  setProfile,
  setProfileError,
  setProfileLoading,
} from "@/features/auth/authSlice";
import { authService } from "@/appwrite/auth";
import { userService } from "@/appwrite/user";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MagicCard } from "@/components/ui/magic-card";

import { useForm } from "react-hook-form";

export default function LoginCard({ className, onLoginSuccess, ...props }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useResolvedTheme();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const login = async (data) => {
    setError("");

    try {
      await authService.login(data);

      const userData = await authService.getCurrentUser();

      if (!userData) {
        throw new Error("Unable to retrieve your account.");
      }

      // Authentication succeeded.
      dispatch(authLogin({userData}));
      dispatch(setProfileLoading());

      try {
        const profileData = await userService.ensureProfile({
          authUser: userData,
        });

        dispatch(setProfile(profileData));
        onLoginSuccess && onLoginSuccess();
        return profileData;
      } catch (profileError) {
        console.error("Profile setup failed:", profileError);

        dispatch(setProfileError());
        navigate("/complete-profile");
      }
    } catch (error) {
      console.error("Login failed:", error);
      setError(
        "Unable to log in. Please check your credentials and try again.",
      );
    }
  };
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="w-full max-w-sm border-none p-0 shadow-none">
        <MagicCard
          gradientColor={theme === "dark" ? "#262626" : "#e1faf4"}
          className="p-4"
        >
          <CardHeader className="text-center mb-4 p-2">
            <CardTitle className="text-xl">Welcome back</CardTitle>
            <CardDescription>
              Enter your credentials to access your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <form id="login-form" onSubmit={handleSubmit(login)}>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    {...register("email", {
                      required: "Email is required",
                      validate: {
                        matchPattern: (value) =>
                          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(
                            value,
                          ) || "Email address must be a valid address",
                      },
                    })}
                  />
                  {errors.email && <p>{errors.email.message}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                  {errors.password && <p>{errors.password.message}</p>}
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-2 border-none p-4">
            <Button
              type="submit"
              className="w-full"
              form="login-form"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </Button>
            <Field>
              <FieldDescription className="text-center">
                Don&apos;t have an account? <Link to="/signup">Sign up</Link>
              </FieldDescription>
            </Field>
          </CardFooter>
        </MagicCard>
      </Card>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
      {error && (
        <Field>
          <FieldDescription className="text-center">{error}</FieldDescription>
        </Field>
      )}
    </div>
  );
}
