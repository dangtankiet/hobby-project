import React from 'react'
import { data, Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons'
import { useForm } from "react-hook-form"
import { getRules, type Schema } from '../utils/rules'
import { Input } from '../components/Input/Input'
import { schema } from '../utils/rules'
import {yupResolver} from '@hookform/resolvers/yup'
import {omit} from 'lodash'
import { useMutation } from '@tanstack/react-query'
import { registerAccount } from '../apis/auth.api'
type FormData = Schema

export const RegisterPage = () => {
    const { register, handleSubmit, getValues, formState: { errors }
    } = useForm<FormData>({resolver: yupResolver(schema)})
    //   const onSubmit = (event) => {} cách cũ
    // cách mới

    console.log(errors)
    const password = getValues("password") // lấy giá trị nhập vào password
    const rules = getRules(getValues)
    const registerAccountMutation = useMutation({
        mutationFn: (body: Omit<FormData,'confirm_password'>) => registerAccount(body)
    })
    const onSubmit = handleSubmit((data) => {
        const body = omit(data,['confirm_password'])
        registerAccountMutation.mutate(body,{
            onSuccess: (data) => {
                console.log(data)
            }
        })
    })
    return (
        <div className='flex h-screen  '>
            <div className='container-left flex flex-col w-1/2 text-black bg-amber-50  gap-4 w-[50%]'>
                <div className=' ml-5 mt-10 flex flex-col items-center '>
                    <p className='text-left text-md font-bold'>Welcome back</p>
                    <p className='text-left text-sm'>Hãy nhập thông tin tài khoản của bạn để đăng ký</p>
                </div>
                <form action="" onSubmit={onSubmit} className='flex flex-col items-center mt-5 ' noValidate>
                    <div className=''>
                        <p className='text-left font-bold'>Email</p>
                        <Input name='email' register={register} rules={rules.email} errorMassage={errors.email?.message} placeHolder='Email' type='email' className='mb-1' />
                    </div>
                    <div className=''>
                        <div className='flex'>
                            <p className='text-left font-bold block'>Password</p>
                            <a href='' className='ml-20 text-green-700 hover:text-blue-400 text-[15px] '>Quên mật khẩu</a>
                        </div>
                        <Input name='password' register={register} rules={rules.password} errorMassage={errors.password?.message} placeHolder='Password' type='password' className='mb-1' />
                    </div>
                    <div className=''>
                        <p className='text-left block font-bold'>Nhập lại mật khẩu</p>
                        <Input name='confirm_password' register={register} rules={rules.confirm_password} errorMassage={errors.confirm_password?.message} placeHolder='Confirm Password' type='password' className='mb-1' autoComplete='on' />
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
