import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Phone, Mail, Github, Linkedin } from "lucide-react"; 
import { EMAIL_JS_SERVICE_ID, EMAIL_JS_TEMPLATE_ID, EMAIL_JS_PUBLIC_KEY } from "../constants";
import Footer from "./Footer";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const username = form.name.trim();
    const user_email = form.email.trim();
    const user_message = form.message.trim();

    if (username === "" || user_email === "" || user_message === "") {
      setLoading(false);
      toast.error("Please fill all the fields.", { position: "bottom-right" });
      return;
    }

    emailjs
      .send(
        EMAIL_JS_SERVICE_ID,
        EMAIL_JS_TEMPLATE_ID,
        {
          from_name: username,
          to_name: "Snehitha Gorapalli",
          reply_to: user_email,
          to_email: "gsnehitha04@gmail.com",
          message: user_message,
        },
        EMAIL_JS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          toast.success("Message sent successfully!", { position: "bottom-right" });
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          toast.error("Uh, oh! Something went wrong. Please try again later.", {
            position: "bottom-right",
          });
        }
      );
  };

  return (
    <div id="contact" className="relative z-0 bg-black w-screen min-h-screen mt-12">
      <div className="text-white overflow-x-hidden pt-12 mt-8">
        <div className="z-10 w-full sm:w-[650px] m-auto p-8 rounded-2xl">
          <p className="font-light">REACH OUT TO ME</p>
          <h2 className="text-5xl font-extrabold mt-2 bg-clip-text text-transparent bg-gradient-to-r from-gray-500 to-pink-500">
            Contact.
          </h2>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
            <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center shadow-md">
              <Phone className="text-purple-400 w-8 h-8 mb-2" />
              <p className="text-gray-400 text-sm">Phone</p>
              <p className="font-bold">+91 6309734090</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center shadow-md">
              <Mail className="text-purple-400 w-8 h-8 mb-2" />
              <p className="text-gray-400 text-sm">Email</p>
              <p className="font-bold">gsnehitha04@gmail.com</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center shadow-md">
              <Github className="text-purple-400 w-8 h-8 mb-2" />
              <p className="text-gray-400 text-sm">GitHub</p>
              <a
                href="https://github.com/snehitha2004"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-400 hover:underline"
              >
                github.com/snehitha2004
              </a>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center shadow-md">
              <Linkedin className="text-purple-400 w-8 h-8 mb-2" />
              <p className="text-gray-400 text-sm">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/snehitha1/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-400 hover:underline"
              >
                linkedin.com/in/snehitha1
              </a>
            </div>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-12 flex flex-col gap-8"
          >
            <label className="flex flex-col">
              <span className="font-medium mb-4">Your Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="py-4 px-6 rounded-lg outline-none border-none font-medium bg-gray-900"
                required
              />
            </label>
            <label className="flex flex-col">
              <span className="font-medium mb-4">Your Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Ex: abc@gmail.com"
                className="py-4 px-6 rounded-lg font-medium bg-gray-900"
                required
              />
            </label>
            <label className="flex flex-col">
              <span className="font-medium mb-4">Your Message</span>
              <textarea
                rows={7}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Do you have anything to say?"
                className="py-4 px-6 rounded-lg outline-none border-none font-medium bg-gray-900"
                required
              />
            </label>

            <button
              type="submit"
              className="pt-3 px-8 rounded-xl outline-none w-fit font-bold shadow-md bg-gray-900 hover:bg-gray-800 transition"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
        <ToastContainer />
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
