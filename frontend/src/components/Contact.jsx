import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { API_ENDPOINTS } from "../config/api";

const CONTACT_EMAIL = "22bmiit217@gmail.com";
const CONTACT_PHONE = "+919638275962";

const buildMailToLink = ({ name, email, message }) => {
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
};

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      await axios.post(API_ENDPOINTS.contact, {
        name: data.name,
        email: data.email,
        message: data.message,
      });

      toast.success("Message sent successfully");
      reset();
    } catch (error) {
      console.log(error);
      if (error.request && typeof window !== "undefined") {
        window.location.href = buildMailToLink(data);
        toast.success("Opening your email app to send the message");
        reset();
        return;
      }

      toast.error(error.response?.data?.error || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      name="Contact"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
    >
      <h1 className="text-2xl md:text-3xl font-bold mb-3">Contact Me</h1>
      <span className="text-sm md:text-base text-slate-700">
        Please fill out the form below to contact me
      </span>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white transition hover:bg-slate-700"
        >
          Email Me
        </a>
        <a
          href={`tel:${CONTACT_PHONE}`}
          className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-800 transition hover:bg-slate-100"
        >
          Call Me
        </a>
      </div>

      <div className="flex flex-col items-center justify-center mt-5">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-slate-200 w-full max-w-md px-5 sm:px-8 py-6 rounded-xl"
        >
          <h1 className="text-lg md:text-xl font-semibold mb-4">
            Send Your Message
          </h1>

          <div className="flex flex-col mb-4">
            <label className="text-sm md:text-base font-medium mb-1">
              Full Name
            </label>
            <input
              {...register("name", { required: true })}
              className="border py-2 px-3 rounded-lg text-sm md:text-base outline-none focus:ring-2 focus:ring-slate-400"
              type="text"
              placeholder="Enter your fullname"
            />
            {errors.name && (
              <span className="mt-1 text-xs md:text-sm text-red-600">
                Name required
              </span>
            )}
          </div>

          <div className="flex flex-col mb-4">
            <label className="text-sm md:text-base font-medium mb-1">
              Email Address
            </label>
            <input
              {...register("email", { required: true })}
              className="border py-2 px-3 rounded-lg text-sm md:text-base outline-none focus:ring-2 focus:ring-slate-400"
              type="email"
              placeholder="Enter your email"
            />
            {errors.email && (
              <span className="mt-1 text-xs md:text-sm text-red-600">
                Email required
              </span>
            )}
          </div>

          <div className="flex flex-col mb-4">
            <label className="text-sm md:text-base font-medium mb-1">
              Message
            </label>
            <textarea
              {...register("message", { required: true })}
              className="min-h-28 resize-y border py-2 px-3 rounded-lg text-sm md:text-base outline-none focus:ring-2 focus:ring-slate-400"
              placeholder="Enter your query"
            />
            {errors.message && (
              <span className="mt-1 text-xs md:text-sm text-red-600">
                Message required
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-black text-white rounded-xl px-4 py-2 text-sm md:text-base hover:bg-slate-700 duration-300 disabled:cursor-not-allowed disabled:bg-slate-500"
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
