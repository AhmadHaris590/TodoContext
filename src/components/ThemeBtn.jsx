import React from 'react'
import {useTheme} from '../contexts'

const ThemeBtn = () => {
    const {themeMode,darkTheme,lightTheme}=useTheme();
    const onChangebtn=(e)=>{
        const darkModeStatus=e.currentTarget.checked
        if(darkModeStatus){
            darkTheme()
        }else{
            lightTheme()
        }
    }
  return (
    <div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input 
        type="checkbox"
        className='sr-only peer'
        value=''
        onChange={onChangebtn}
        checked={themeMode==="dark"}
        />
        <div className='peer w-12 h-12 flex justify-center items-center rounded-full shadow-lg/50 shadow-yellow-200 light:shadow-black'>{themeMode==="dark"?"🌙":"🔆"}</div>
        {/* <div className="w-11 h-6 bg-red-200 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-500"></div> */}
        {/* <span className="ml-3 text-sm font-medium text-gray-900">Toggle Theme</span> */}
      </label>
    </div>
  )
}

export default ThemeBtn
