import React, { type HTMLInputAutoCompleteAttribute } from 'react'
import type { RegisterOptions, UseFormRegister } from 'react-hook-form'
interface PropsInput {
    className?: string,
    type: React.HTMLInputTypeAttribute,
    placeHolder?: string,
    name: string,
    errorMassage?: string,
    rules?: RegisterOptions,
    autoComplete?: HTMLInputAutoCompleteAttribute
    register: UseFormRegister<any>
}
export const Input = ({className,name,placeHolder,type,errorMassage,register,rules,autoComplete}: PropsInput) => {
    return (
        <div className={className}>
            <input className='rounded-md  mt-2 mb-2 border p-2 border-black w-2xs' type={type} placeholder={placeHolder}
                {...register(name, rules)} autoComplete={autoComplete} />
            <p className='text-red-600 text-left mt-1  min-h-[1.25rem] text-sm'>{errorMassage}</p>
        </div>
    )
}
