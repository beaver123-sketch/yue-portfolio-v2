"use client";
import {useState,useEffect} from "react";
export function EditorAccess({editable}:{editable:boolean}){
  const [show,setShow]=useState(false),[message,setMessage]=useState("");
  useEffect(()=>setShow(new URLSearchParams(location.search).get("edit")==="1" || new URLSearchParams(location.search).get("edit")==="visits"),[]);
  if(!editable&&!show)return null;
  return <form className="ys-login" onSubmit={async event=>{
    event.preventDefault();
    const password=new FormData(event.currentTarget).get("password");
    setMessage("正在验证…");
    try{
      const response=await fetch("/api/editor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password,logout:editable})});
      if(response.ok)location.replace(editable?"/portfolio":location.href);
      else setMessage(response.status===429?"尝试次数过多，请 5 分钟后再试":response.status===403?"请检查管理口令":"管理服务暂时不可用");
    }catch{setMessage("连接失败，请重试")}
  }}>
    {!editable&&<input autoComplete="current-password" type="password" name="password" placeholder="管理口令" aria-label="管理口令" required/>}
    <button className="yc-photo-toggle" type="submit">{editable?"退出管理":"登录管理"}</button>
    <span role="status">{message}</span>
  </form>
}
