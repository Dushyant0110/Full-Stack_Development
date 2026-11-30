import { useState } from "react"
export default function Button({handleBtnClick,content}){
   
    return (
        <>
        <button
          type="button"
          className="counter"
          onClick={handleBtnClick}
        >
          {content}
        </button>
        </>
    )
}