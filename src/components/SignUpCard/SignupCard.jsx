"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { login } from "@/features/auth/authSlice";
import { authService } from "@/appwrite/auth";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { cn } from "cn";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { MagicCard } from "@/components/ui/magic-card";

export default function SignupCard({ className, ...props }) {
  const dispatch = useDispatch();
  const themeMode = useSelector((state) => state.themeMode.mode) || "system";
  const theme =
    themeMode === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : themeMode;
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const signup = async (data) => {
    setError("");
    try {
      const userData = await authService.createAccount(data)
      if (userData) {
          const userData = await authService.getCurrentUser()
          if(userData) dispatch(login(userData));
          console.log("User created successfully:", userData);
          navigate("/")
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="w-full max-w-sm border-none p-0 shadow-none">
        <MagicCard
          gradientColor={theme === "dark" ? "#262626" : "#e1faf4"}
          className="p-4"
        >
          <CardHeader className="text-center p-4">
            <CardTitle className="text-xl">Create your account</CardTitle>
            <CardDescription className="mb-2">
              Enter your email below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(signup)}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">Username</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter UserName"
                    {...register("name", {
                      required: true,
                    })}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    {...register("email", {
                      required: "Email is required",
                      validate: {
                        matchPatern: (value) =>
                          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(
                            value,
                          ) || "Email address must be a valid address",
                      },
                    })}
                  />
                  {errors.email && <p>{errors.email.message}</p>}
                </Field>
                <Field>
                  <Field className="grid grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", {
                          required: "Password is required",
                        })}
                      />
                      {errors.password && <p>{errors.password.message}</p>}
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="confirm-password">
                        Confirm Password
                      </FieldLabel>
                      <Input
                        id="confirm-password"
                        type="password"
                        placeholder="Re-Enter your password"
                        {...register("confirmPassword", {
                          required: true,
                        })}
                      />
                    </Field>
                  </Field>
                  <FieldDescription>
                    Must be at least 8 characters long.
                  </FieldDescription>
                </Field>
                <Field>
                  <Button type="submit">Create Account</Button>
                  <FieldDescription className="text-center">
                    Already have an account? <Link to="/login">Login</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </MagicCard>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our{" "}
        <Link to="/signup">Terms of Service</Link> and{" "}
        <Link to="/signup">Privacy Policy</Link>.
      </FieldDescription>
      {error && (
        <Field>
          <FieldDescription className="text-center">{error}</FieldDescription>
        </Field>
      )}
    </div>
  );
}
