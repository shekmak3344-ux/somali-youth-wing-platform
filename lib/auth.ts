import {cookies} from "next/headers"; import {SignJWT,jwtVerify} from "jose"; import bcrypt from "bcryptjs";
const secret=new TextEncoder().encode(process.env.AUTH_SECRET||"development-only-change-me");
export type Session={userId:string;username:string;roles:{code:string;portal:string;regionId?:string;zoneId?:string;cityId?:string;woredaId?:string}[]};
export const hashPassword=(v:string)=>bcrypt.hash(v,12);
export const verifyPassword=(v:string,h:string)=>bcrypt.compare(v,h);
export async function createSession(s:Session){const t=await new SignJWT(s).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(secret);(await cookies()).set("youth_session",t,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:28800});}
export async function getSession():Promise<Session|null>{const t=(await cookies()).get("youth_session")?.value;if(!t)return null;try{const {payload}=await jwtVerify(t,secret);return payload as unknown as Session}catch{return null}}
export async function requireSession(){const s=await getSession();if(!s)throw new Error("UNAUTHENTICATED");return s}
export async function destroySession(){(await cookies()).delete("youth_session")}
export function canAccessScope(s:Session,scope:{regionId:string;zoneId?:string|null;cityId?:string|null;woredaId?:string|null}){return s.roles.some(r=>{if(r.code==="GOVERNANCE_MAIN_ADMIN")return true;if(r.regionId&&r.regionId!==scope.regionId)return false;if(r.zoneId&&r.zoneId!==scope.zoneId)return false;if(r.cityId&&r.cityId!==scope.cityId)return false;if(r.woredaId&&r.woredaId!==scope.woredaId)return false;return true})}
