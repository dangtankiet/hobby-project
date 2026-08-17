import type { RegisterOptions, UseFormGetValues } from "react-hook-form"

type Rules = {[key in 'email'|'password'|'confirm_password']?: RegisterOptions}

export const getRules = (getValues?: UseFormGetValues<any> ): Rules => ({
    email: {
        required: {
            value: true,
            message: "Email bắt buộc"
        }, pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Email không đúng định dạng"
        },maxLength:{
            value: 150,
            message: "độ dài từ 5 - 150 kí tự"
        },minLength:{
            value: 5,
            message: "độ dài từ 5 - 150 kí tự"
        }
    },
    password: {
        required: {
            value: true,
            message: "Mật khẩu bắt buộc"
        },maxLength:{
            value: 150,
            message: "độ dài từ 5 - 150 kí tự"
        },minLength:{
            value: 5,
            message: "độ dài từ 5 - 150 kí tự"
        }
    },
    confirm_password: {
        required: {
            value: true,
            message: "Nhập lại mật khẩu bắt buộc"
        },maxLength:{
            value: 150,
            message: "độ dài từ 5 - 150 kí tự"
        },minLength:{
            value: 5,
            message: "độ dài từ 5 - 150 kí tự"
        },validate: typeof getValues ==='function' ?  (value) => value === getValues('password') || "Cần nhập đúng password" : undefined
    }

})
