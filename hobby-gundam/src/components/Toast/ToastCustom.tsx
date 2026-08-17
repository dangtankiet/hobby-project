
import { ToastContainer } from 'react-toastify'
const ToastCustom = () => {
  return (
     <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
  )
}

export default ToastCustom