import { LoignForm } from "@/app/feature/auth/components/login-form";
import { requireUnAuth } from "@/lib/auth-utils";
import Image from "next/image";
import Link from "next/link";


const Page =  async () => {

    await requireUnAuth();
    
    return (
        <div>
            <LoignForm />
        </div>
    );
}
 
export default Page;