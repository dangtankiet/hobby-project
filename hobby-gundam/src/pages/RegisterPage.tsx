import React from 'react'
import { data, Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons'
import { useForm } from "react-hook-form"
import { getRules } from '../utils/rules'


interface FormData {
    email: string,
    password: string,
    confirm_password: string // tên biến trên server có dạng _
}

export const RegisterPage = () => {
    const { register, handleSubmit, getValues, formState: { errors } } = useForm<FormData>()
    //   const onSubmit = (event) => {} cách cũ
    // cách mới
    const onSubmit = handleSubmit((data) => {
        console.log(data)
    })
    console.log(errors)
    const password = getValues("password") // lấy giá trị nhập vào password
    const rules = getRules(getValues)
    return (
        <div className='flex h-screen  '>
            <div className='container-left flex flex-col w-1/2 text-black bg-amber-50  gap-4 w-[50%]'>
                <div className=' ml-5 mt-10 flex flex-col items-center '>
                    <p className='text-left text-md font-bold'>Welcome back</p>
                    <p className='text-left text-sm'>Hãy nhập thông tin tài khoản của bạn để đăng ký</p>
                </div>
                <form action="" onSubmit={onSubmit} className='flex flex-col items-center mt-5 ' noValidate>
                    <div className='mb-1'>
                        
                        <p className='text-left block font-bold'>Email</p>
                        <input className='rounded-md  mt-2 mb-2 border p-2 border-black w-2xs' type="email" placeholder="Email"
                            {...register("email",rules.email)} />
                            <p className='text-red-600 text-left mt-1  min-h-[1.25rem] text-sm'>{errors.email?.message}</p>
                    </div>
                    <div className=''>
                        <div className='flex'>
                            <p className='text-left font-bold block'>Password</p>
                            <a href='' className='ml-20 text-green-700 hover:text-blue-400 text-[15px] '>Quên mật khẩu</a>
                        </div>

                        <input className='rounded-md  mt-2 border p-2 border-black w-2xs' type="password" placeholder="Mật khẩu" {...register("password",rules.password)} autoComplete='on' />
                        <p className='text-red-600 text-left mt-1  min-h-[1.25rem] text-sm'>{errors.password?.message}</p>
                    </div>
                    <div className=''>
                        <p className='text-left block font-bold'>Nhập lại mật khẩu</p>
                        <input className='rounded-md mb-5  mt-2 border p-2 border-black w-2xs' type="repassword" placeholder="Nhập lại mật khẩu" {...register("confirm_password",{...rules.confirm_password })} autoComplete='on' />
                        <p className='text-red-600 text-left min-h-[1.25rem] text-sm'>{errors.confirm_password?.message}</p>
                    </div>
                    <div className='flex flex-col mt-2'>
                        <div className='flex gap-2'>
                            <input type='checkbox' className=""></input>
                            <label htmlFor="remember">Ghi nhớ mật khẩu</label>
                        </div>
                        {/* mặc định type sẽ là submit nếu ko khai báo type */}
                        <button type='submit' className='h-auto text-white rounded-sm w-2xs bg-blue-500 hover:bg-blue-400 p-2 mt-5'>Đăng Nhập</button>
                    </div>
                </form>
                <div className='flex justify-center mt-2'>
                    <div className='bg-gray-700 w-[150px] h-[1px] mt-2'></div>
                    <div className='px-2 text-gray-400 text-sm'>OR</div>
                    <div className='bg-gray-700 w-[150px] h-[1px] mt-2'></div>
                </div>
                <div className='flex justify-center mt-2 '>
                    <a href='' className='flex border hover:bg-blue-200 border-black rounded-2xl p-1 '>
                        <FontAwesomeIcon size='2xs' className='pt-2' icon={faGoogle} style={{ color: "rgb(56, 20, 150)", }} />
                        <p className='pt-0.5 pl-1 text-[10px]'>Đăng nhập với Google</p>
                    </a>
                    <a href='' className='flex ml-6 border hover:bg-blue-200 border-black rounded-2xl p-1'>
                        <FontAwesomeIcon size='2xs' className='pt-2' icon={faApple} style={{ color: "rgb(56, 20, 150)", }} />
                        <p className='pt-0.5 pl-1 text-[10px]'>Đăng nhập với Apple</p>
                    </a>
                    <div></div>
                </div>
            </div>
            <div className="min-h-screen w-[50%] bg-white relative">
                {/* Pink Glow Background */}
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: `
        radial-gradient(125% 125% at 50% 90%, #ffffff 40%, #ec4899 100%)
      `,
                        backgroundSize: "100% 100%",
                    }}
                />
                <img
                    src="/images/banner.jpg"
                    alt="Mô tả ảnh"
                    className="w-50% h-64 object-cover rounded-2xl"
                />
            </div>
        </div>
    )
}
