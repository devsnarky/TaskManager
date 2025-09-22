import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Textbox from "../components/Textbox";

const Login = () => {
  const user = "";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const submitHandler = async (data) => {
    console.log("submit", data);
  };

  useEffect(() => {
    user && navigate("/dashboard");
    //navigate to dashboard
  }, [navigate, user]);

  return (
    <div
      className="w-full min-h-screen flex items-center justify-center
  flex-col lg:flex-row bg-[#f3f4f6]"
    >
      <div className="w-full md:w-auto flex gap-0 md:gap-40 flex-col md:flex-row items-center justify-center">
        {/* Left Side */}
        <div className="h-full w-full lg:w-2/3 flex flex-col items-center justify-center">
          <div
            className="w-full md:max-w-lg 2xl:max-w-3xl flex flex-col items-center justify-center 2xl:-mt-20"
            style={{
              gap: "1.25rem",
            }}
          >
            <span
              className="flex border text-sm md:text-base border-gray-400 text-gray-700 bg-white shadow-sm whitespace-nowrap"
              style={{
                paddingLeft: "0.5rem",
                paddingRight: "0.5rem",
                paddingTop: "0.25rem",
                paddingBottom: "0.25rem",
                gap: "0.25rem",
                borderRadius: "9999px",
              }}
            >
              Manage your team's tasks from one place!
            </span>
            <p
              className="flex flex-col text-4xl md:text-6xl 2xl:text-7xl
            font-black text-center text-blue-700"
              style={{
                gap: "0rem",
              }}
            >
              <span>Cloud-Based</span>
              <span>Task Manager</span>
            </p>
            <div className="cell">
              <div className="circle rotate-in-up-left"></div>
            </div>
          </div>
        </div>
        {/* Right Side */}
        <div
          className="w-full md:w-1/3 flex flex-col justify-center items-center"
          style={{
            padding: "1rem",
          }}
        >
          <form
            onSubmit={handleSubmit(submitHandler)}
            className="form-container w-full md:w-[400px] flex
             flex-col bg-white"
            style={{
              paddingLeft: "2.5rem",
              paddingRight: "2.5rem",
              paddingTop: "3.5rem",
              paddingBottom: "3.5rem",
              gap: "2rem",
            }}
          >
            <div className="">
              <p className="text-blue-600 text-3xl font-bold text-center">
                Welcome back!
              </p>
              <p className="text-center text-base text-gray-700">
                Please enter your credentials to continue.
              </p>
            </div>
            <div
              className="flex flex-col"
              style={{
                gap: "1.25rem",
              }}
            >
              <Textbox
                placeholder="email@example.com"
                type="email"
                name="email"
                label="Email"
                className="w-full rounded-full"
                register={register("email", { required: "Email is required" })}
                error={errors.email ? errors.email.message : ""}
              />
              <Textbox
                placeholder="password"
                type="password"
                name="password"
                label="Password"
                className="w-full rounded-full"
                register={register("password", {
                  required: "Password is required",
                })}
                error={errors.password ? errors.password.message : ""}
              />
              <span
                className="text-sm text-gray-500 hover:text-blue-600 hover:underline cursor-pointer"
                style={{ paddingLeft: "0.675rem" }}
              >
                Forgot Password?
              </span>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <button
                  type="submit"
                  label="submit"
                  className="text-white font-medium"
                  style={{
                    padding: "0.5rem 1.5rem",
                    borderRadius: "9999px",
                    border: "1px solid #6b7280",
                    cursor: "pointer",
                    backgroundColor: "transparent",
                    color: "#374151",
                  }}
                >
                  Sign In
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
