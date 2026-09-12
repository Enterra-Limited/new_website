"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

export const contactSchema = yup.object({
  fullName: yup.string().trim().required("Full name is required"),
  email: yup.string().trim().email("Enter a valid email address").required("Email is required"),
  subject: yup.string().trim().required("Subject is required"),
  phone: yup.string().trim().optional(),
  message: yup
    .string()
    .trim()
    .required("Please add a message")
    .min(10, "Tell us a little more (at least 10 characters)"),
});

export type ContactFormValues = yup.InferType<typeof contactSchema>;

const inputClasses =
  "w-full rounded-lg border bg-[#f7f7f5] px-4 py-3 text-sm text-[#1c1c1a] placeholder:text-[#a8a59e] focus:border-[#0c2b26] focus:outline-none focus:ring-1 focus:ring-[#0c2b26]";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-red-600">{message}</p>;
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: yupResolver(contactSchema),
    defaultValues: { fullName: "", email: "", subject: "", phone: "", message: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col">
      <div>
        <label
          htmlFor="fullName"
          className="text-sm font-medium text-[#1c1c1a]">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          placeholder="Your Full Name"
          className={`mt-2 ${inputClasses} ${errors.fullName ? "border-red-400" : "border-[#e5e3dd]"}`}
          {...register("fullName")}
        />
        <FieldError message={errors.fullName?.message} />
      </div>

      <div className="mt-5">
        <label
          htmlFor="email"
          className="text-sm font-medium text-[#1c1c1a]">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="youremailaddress@gmail.com"
          className={`mt-2 ${inputClasses} ${errors.email ? "border-red-400" : "border-[#e5e3dd]"}`}
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="subject"
            className="text-sm font-medium text-[#1c1c1a]">
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            id="subject"
            type="text"
            placeholder="How can we help you?"
            className={`mt-2 ${inputClasses} ${errors.subject ? "border-red-400" : "border-[#e5e3dd]"}`}
            {...register("subject")}
          />
          <FieldError message={errors.subject?.message} />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="text-sm font-medium text-[#1c1c1a]">
            Phone (optional)
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1(000)000-000"
            className={`mt-2 ${inputClasses} border-[#e5e3dd]`}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="text-sm font-medium text-[#1c1c1a]">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us more..."
          className={`mt-2 ${inputClasses} resize-none ${errors.message ? "border-red-400" : "border-[#e5e3dd]"}`}
          {...register("message")}
        />
        <FieldError message={errors.message?.message} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-lg bg-[#0c2b26] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#0f3a33] disabled:cursor-not-allowed disabled:opacity-60">
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className="mt-3 text-center text-sm text-[#0c2b26]">
          Thanks for reaching out — we&apos;ll get back to you within 1 business day.
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-center text-sm text-red-600">
          Something went wrong sending your message. Please try again.
        </p>
      )}
    </form>
  );
}
