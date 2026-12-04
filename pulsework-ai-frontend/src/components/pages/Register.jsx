
import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser, getErrorMessage } from "@/lib/api";

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must contain at least 2 characters"),

    email: z.string().email("Enter a valid email address"),

    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .regex(/[A-Z]/, "Password must contain an uppercase letter")
      .regex(/[a-z]/, "Password must contain a lowercase letter")
      .regex(/[0-9]/, "Password must contain a number")
      .regex(/[@$!%*?&]/, "Password must contain a special character"),

    confirmPassword: z.string(),

    role: z.enum(["user", "admin"]),

    adminCode: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine(
    (data) => data.role !== "admin" || (data.adminCode || "").trim().length > 0,
    {
      message: "Admin access code is required",
      path: ["adminCode"],
    }
  );

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "user", adminCode: "" },
  });

  const selectedRole = watch("role");

  const onSubmit = async (data) => {
    try {
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
        adminCode: data.role === "admin" ? data.adminCode.trim() : undefined,
      });
      navigate("/login");
    } catch (error) {
      setError("root", { message: getErrorMessage(error) });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF3E3] p-4 sm:p-6 lg:p-10">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

        {/* Left Branding Section */}
        <div className="relative hidden overflow-hidden bg-[#4B2E2B] p-12 text-[#FFF3E3] lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#C08552]/30" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-[#C08552]/30" />
          <div className="absolute right-10 top-40 h-32 w-32 rounded-full bg-[#C08552]/10" />

          <div className="relative z-10">
            <Link to="/" className="text-2xl font-bold tracking-tight">
              PulseWorks <span className="text-[#C08552]">AI</span>
            </Link>

            <div className="mt-24">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#C08552]">
                Get Started
              </p>

              <h1 className="max-w-md text-5xl font-bold leading-tight">
                Make space
                <br />
                for your
                <br />
                <span className="text-[#C08552]">next big idea.</span>
              </h1>

              <p className="mt-6 max-w-sm text-base leading-7 text-[#FFF3E3]/70">
                Create your workspace and bring your goals, tasks, and team
                projects into one place.
              </p>
            </div>
          </div>

          <div className="relative z-10 border-t border-[#FFF3E3]/15 pt-6">
            <p className="text-sm text-[#FFF3E3]/60">
              Start organized. Stay focused. Achieve more.
            </p>
          </div>
        </div>

        {/* Register Form */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-md">

            {/* Mobile Branding */}
            <div className="mb-8 lg:hidden">
              <Link
                to="/"
                className="text-2xl font-bold tracking-tight text-[#4B2E2B]"
              >
                PulseWorks <span className="text-[#C08552]">AI</span>
              </Link>
            </div>

            <Card className="border-0 bg-transparent shadow-none">
              <CardHeader className="space-y-3 px-0">
                <p className="text-sm font-semibold uppercase tracking-widest text-[#C08552]">
                  Create Account
                </p>

                <CardTitle className="text-3xl font-bold text-[#4B2E2B] sm:text-4xl">
                  Join PulseWorks
                </CardTitle>

                <CardDescription className="text-base text-[#8C5A3C]">
                  Set up your account and get started.
                </CardDescription>
              </CardHeader>

              <CardContent className="px-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[#4B2E2B]">
                      Full name
                    </Label>

                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      autoComplete="name"
                      {...register("name")}
                      className="h-12 rounded-xl border-[#E8D3BD] bg-[#FFF9F2] text-[#4B2E2B] placeholder:text-[#B89A83] focus-visible:ring-[#C08552]"
                    />

                    {errors.name && (
                      <p className="text-sm text-red-600">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#4B2E2B]">
                      Email address
                    </Label>

                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      {...register("email")}
                      className="h-12 rounded-xl border-[#E8D3BD] bg-[#FFF9F2] text-[#4B2E2B] placeholder:text-[#B89A83] focus-visible:ring-[#C08552]"
                    />

                    {errors.email && (
                      <p className="text-sm text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Role */}
                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-[#4B2E2B]">
                      Register as
                    </Label>

                    <select
                      id="role"
                      {...register("role")}
                      className="h-12 w-full rounded-xl border border-[#E8D3BD] bg-[#FFF9F2] px-3 text-sm text-[#4B2E2B] outline-none focus:ring-2 focus:ring-[#C08552]"
                    >
                      <option value="user">User (team member)</option>
                      <option value="admin">Admin</option>
                    </select>

                    {errors.role && (
                      <p className="text-sm text-red-600">
                        {errors.role.message}
                      </p>
                    )}
                  </div>

                  {/* Admin access code (admin only) */}
                  {selectedRole === "admin" && (
                    <div className="space-y-2">
                      <Label htmlFor="adminCode" className="text-[#4B2E2B]">
                        Admin access code
                      </Label>

                      <Input
                        id="adminCode"
                        type="password"
                        placeholder="Enter the admin access code"
                        autoComplete="off"
                        {...register("adminCode")}
                        className="h-12 rounded-xl border-[#E8D3BD] bg-[#FFF9F2] text-[#4B2E2B] placeholder:text-[#B89A83] focus-visible:ring-[#C08552]"
                      />

                      {errors.adminCode && (
                        <p className="text-sm text-red-600">
                          {errors.adminCode.message}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-[#4B2E2B]">
                      Password
                    </Label>

                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        autoComplete="new-password"
                        {...register("password")}
                        className="h-12 rounded-xl border-[#E8D3BD] bg-[#FFF9F2] pr-16 text-[#4B2E2B] placeholder:text-[#B89A83] focus-visible:ring-[#C08552]"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-[#A66D42] hover:text-[#4B2E2B]"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>

                    {errors.password && (
                      <p className="text-sm text-red-600">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-[#4B2E2B]"
                    >
                      Confirm password
                    </Label>

                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        {...register("confirmPassword")}
                        className="h-12 rounded-xl border-[#E8D3BD] bg-[#FFF9F2] pr-16 text-[#4B2E2B] placeholder:text-[#B89A83] focus-visible:ring-[#C08552]"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-[#A66D42] hover:text-[#4B2E2B]"
                      >
                        {showConfirmPassword ? "Hide" : "Show"}
                      </button>
                    </div>

                    {errors.confirmPassword && (
                      <p className="text-sm text-red-600">
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>

                  {errors.root && (
                    <p className="text-sm text-red-600">
                      {errors.root.message}
                    </p>
                  )}

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 h-12 w-full rounded-xl bg-[#4B2E2B] text-base font-semibold text-white transition hover:bg-[#6F4536]"
                  >
                    {isSubmitting ? "Creating account..." : "Create account"}
                  </Button>

                  <p className="pt-2 text-center text-sm text-[#8C5A3C]">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="font-semibold text-[#A66D42] hover:text-[#4B2E2B]"
                    >
                      Sign in
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
