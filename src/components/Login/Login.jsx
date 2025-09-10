import React, {  useEffect } from "react"
import { AuthConsumer } from "../../role-access/authContext"
import anime from "animejs/lib/anime.es.js"
import "./Login.css"
import Bg from "../../assets/bg.jpg"
import Bg2 from "../../assets/bg2.jpg"
import Bg3 from "../../assets/bg3.png"
import logo from "../../assets/logo.png"

const Login = () => {
  const [state, setState] = React.useState({
    username: "",
    password: "",
  })

  useEffect(() => {
    let current = null
    const emailInput = document.querySelector("#email")
    const passwordInput = document.querySelector("#password")
    const submitButton = document.querySelector("#submit")

    if (emailInput) {
      emailInput.addEventListener("focus", function () {
        if (current) current.pause()
        current = anime({
          targets: "path",
          strokeDashoffset: {
            value: 3,
            duration: 700,
            easing: "easeOutQuart",
          },
          strokeDasharray: {
            value: "240 1386",
            duration: 700,
            easing: "easeOutQuart",
          },
        })
      })
    }

    if (passwordInput) {
      passwordInput.addEventListener("focus", function () {
        if (current) current.pause()
        current = anime({
          targets: "path",
          strokeDashoffset: {
            value: -336,
            duration: 700,
            easing: "easeOutQuart",
          },
          strokeDasharray: {
            value: "240 1386",
            duration: 700,
            easing: "easeOutQuart",
          },
        })
      })
    }

    if (submitButton) {
      submitButton.addEventListener("focus", function () {
        if (current) current.pause()
        current = anime({
          targets: "path",
          strokeDashoffset: {
            value: -730,
            duration: 700,
            easing: "easeOutQuart",
          },
          strokeDasharray: {
            value: "530 1386",
            duration: 700,
            easing: "easeOutQuart",
          },
        })
      })
    }

    return () => {
      if (emailInput) emailInput.removeEventListener("focus", () => {})
      if (passwordInput) passwordInput.removeEventListener("focus", () => {})
      if (submitButton) submitButton.removeEventListener("focus", () => {})
    }
  }, [])

  return (
    <AuthConsumer>
      {({ _handleLogin }) => (
        <div>
          <div className="flex bg-gray-300 flex-col h-[calc(100%)] items-center md:mt-[190px] place-content-center w-[100%] ">
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src="img/bg.jpg"
                alt="Watermark"
                className=" brightness-50 watermark-image w-screen h-screen"
              />
            </div>

            <div className="mx-auto flex  h-[320px] w-full sm:w-[640px] translate-y-3/4 sm:translate-y-0">
              <div className="h-[calc(100%-40px)] bg-white w-[50%] top-[16px] relative rounded-l-[20px]  opacity-85 hidden md:block">
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="border-animation p-8 text-center relative">
                    <div className="font-sans text-4xl font-semibold text-white">Smart City</div>
                    <div className="text-gray-600 text-sm leading-6 flex justify-center mt-4 ">
                      <img src={logo} alt="Watermark" className="w-36" />
                    </div>
                  </div>
                </div>
                <div className="h-[100%] w-[100%]   ">
                  <img src={Bg3} className="h-[100%] rounded-l-[20px]" />
                </div>
              </div>
            
              <div className="right  border-solid border-[3px] border-sky-500 rounded-[10px] opacity-95">
                <svg viewBox="0 0 320 300">
                  <defs>
                    <linearGradient
                      inkscape:collect="always"
                      id="linearGradient"
                      x1="13"
                      y1="193.49992"
                      x2="307"
                      y2="193.49992"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop style={{ stopColor: "#05E2AF" }} offset="0" id="stop876" />
                      <stop style={{ stopColor: "#3372E3" }} offset="1" id="stop878" />
                    </linearGradient>
                  </defs>
                  <path d="m 40,120.00016 239.99984,-3.2e-4 c 0,0 24.99263,0.79932 25.00016,35.00016 0.008,34.20084 -25.00016,35 -25.00016,35 h -239.99984 c 0,-0.0205 -25,4.01348 -25,38.5 0,34.48652 25,38.5 25,38.5 h 215 c 0,0 20,-0.99604 20,-25 0,-24.00396 -20,-25 -20,-25 h -190 c 0,0 -20,1.71033 -20,25 0,24.00396 20,25 20,25 h 168.57143" />
                </svg>
                <form
                  className="form sm:mt-[-100px]"
                  onSubmit={(e) => {
                    e.preventDefault()
                    _handleLogin(state)
                  }}
                >
                  <legend htmlFor="email">ชื่อผู้ใช้งาน</legend>
                  <input
                    id="email"
                    autoComplete="username"
                    onChange={(e) => {
                      setState({ ...state, username: e.target.value })
                    }}
                  />
                  <legend htmlFor="password">Password</legend>
                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    onChange={(e) => {
                      setState({ ...state, password: e.target.value })
                    }}
                  />

                  <input type="submit" id="submit" value="Login"></input>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </AuthConsumer>
  )
}

export default Login
