import type { RegisterOptions, UseFormGetValues } from "react-hook-form"
import * as yup from 'yup'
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
export const schema = yup.object({
    email: yup.string().required("Email là bắt buộc")
    .email("Email không đúng định dạng").min(5,"Độ dài kí tự từ 5 - 160 kí tự")
    .min(5,"Độ dài kí tự từ 5 - 160 kí tự")
    .max(160,"Độ dài kí tự từ 5 - 160 kí tự"),
    password: yup.string().required("password là bắt buộc")
    .min(5,"Độ dài kí tự từ 5 - 160 kí tự")
    .min(5,"Độ dài kí tự từ 5 - 160 kí tự")
    .max(160,"Độ dài kí tự từ 5 - 160 kí tự"),
    confirm_password: yup.string().required("password là bắt buộc")
    .min(5,"Độ dài kí tự từ 5 - 160 kí tự")
    .min(5,"Độ dài kí tự từ 5 - 160 kí tự")
    .max(160,"Độ dài kí tự từ 5 - 160 kí tự")
    .oneOf([yup.ref('password')],'Nhập lại mật khẩu không khớp') //lấy value ô passowrd để thông báo error
    

}).required()
export type Schema = yup.InferType<typeof schema>
