import SignInFormClient from "@/modules/auth/components/sign-in-form-client";
import Image from "next/image";

const Page = () => {
  return (
    <>
      <Image
        src="/login3.svg"
        alt="Workspace security illustration"
        width={300}
        height={191}
        priority
        className="mb-3 object-contain"
      />
      <SignInFormClient />
    </>
  );
};

export default Page;