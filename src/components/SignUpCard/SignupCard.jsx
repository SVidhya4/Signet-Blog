"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useForm, useWatch } from "react-hook-form";
import { useResolvedTheme } from "@/hooks/useResolvedTheme";
import {
  login,
  setProfile,
  setProfileLoading,
  setProfileError,
} from "@/features/auth/authSlice";
import { authService } from "@/appwrite/auth";
import { userService } from "@/appwrite/user";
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
import { useNavigate } from "react-router-dom";

export default function SignupCard({ className, onSignUpSuccess, ...props }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useResolvedTheme();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    control,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm();

  const password = useWatch({
    control,
    name: "password",
  });

  const getSignupErrorMessage = (error) => {
    switch (error.type) {
      case "user_already_exists":
        return "An account with this email already exists. Please log in.";

      case "general_rate_limit_exceeded":
        return "Too many attempts. Please try again later.";

      default:
        return "Unable to create your account. Please try again.";
    }
  };

    const signup = async (data) => {
    setError("");

    try {
      await authService.createAccount({
        email: data.email,
        password: data.password,
        name: data.name,
      });

      const userData = await authService.getCurrentUser();
      if (!userData) {
        throw new Error("Unable to retrieve your account.");
      }

      dispatch(login({ userData }));
      dispatch(setProfileLoading());

      try {
        await userService.createUser({
          $id: userData.$id,
          userId: data.userId,
          name: data.name,
          email: data.email,
        });
      } catch (createErr) {
        if (createErr?.code !== 409) {
          console.error("Initial profile creation failed:", createErr);
        }
      }

      try {
        const profileData = await userService.ensureProfile({
          authUser: userData,
        });

        dispatch(setProfile(profileData));
        onSignUpSuccess && onSignUpSuccess();
      } catch (profileError) {
        console.error("Profile setup failed:", profileError);
        dispatch(setProfileError());
        navigate("/complete-profile");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      setError(getSignupErrorMessage(error));
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {error && (
        <Field>
          <FieldDescription className="text-center text-sm text-destructive">
            {error}
          </FieldDescription>
        </Field>
      )}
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
                  <FieldLabel htmlFor="username">Username</FieldLabel>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter username"
                    {...register("name", {
                      required: "Username is required",
                      minLength: {
                        value: 2,
                        message: "Username must be at least 2 characters",
                      },
                    })}
                  />
                  {errors.name && <p>{errors.name.message}</p>}
                </Field>
                <Field>
                  <FieldLabel htmlFor="userId">UserId</FieldLabel>
                  <Input
                    id="userId"
                    type="text"
                    placeholder="Enter UserId"
                    {...register("userId", {
                      required: "UserId is required",
                      minLength: {
                        value: 2,
                        message: "UserId must be at least 2 characters",
                      },
                    })}
                  />
                  {errors.userId && <p>{errors.userId.message}</p>}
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
                        matchPattern: (value) =>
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
                          minLength: {
                            value: 8,
                            message: "Password must be at least 8 characters",
                          },
                          onChange: () => {
                            if (getValues("confirmPassword")) {
                              trigger("confirmPassword");
                            }
                          },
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
                        placeholder="Re-enter your password"
                        {...register("confirmPassword", {
                          required: "Please confirm your password",
                          validate: (value) =>
                            value === password || "Passwords do not match",
                        })}
                      />
                      {errors.confirmPassword && (
                        <p>{errors.confirmPassword.message}</p>
                      )}
                    </Field>
                  </Field>
                  <FieldDescription>
                    Must be at least 8 characters long.
                  </FieldDescription>
                </Field>
                <Field>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Creating account..." : "Sign up"}
                  </Button>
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
    </div>
  );
}
