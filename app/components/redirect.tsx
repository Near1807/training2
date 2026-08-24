"use server"

import { redirect } from "next/navigation"



export async function Redirect(id:string){
    redirect(`/lieux/${id}`)
}