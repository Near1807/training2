"use server"

import { revalidatePath } from "next/cache";
import { db } from "@/db"
import {Users } from "@/db/shema"
import { eq } from "drizzle-orm";

export async function Get_All() {
    return await db.select().from(Users)
}

export async function New_User(form :FormData) {
    try{
    await db.insert(Users).values({
        name: String(form.get("name")),
        age: Number(form.get("age")),
        password: String(form.get("password")),
    })
    }
    catch{
        
    }
    
  revalidatePath('/')
}

export async function Get_Info(id:string) {
    return await db.select().from(Users).where(eq(Users.id, id))
}

export async function Delete(id: string) {
    await db.delete(Users).where(eq(Users.id, id))
    revalidatePath('/')
}

export async function ChangeInfo(id: string, params: FormData) {
  await db.update(Users)
    .set({
      name: String(params.get("name")),
      age: Number(params.get("age")),
      password: String(params.get("password")),
    })
    .where(eq(Users.id, id))
    revalidatePath('/')
}