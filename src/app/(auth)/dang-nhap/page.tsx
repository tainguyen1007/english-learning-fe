import LoginForm from "@/src/components/Auth/login-form";
import Image from "next/image";

const LoginPage = () => {
  return (
    <div className="flex h-screen flex-col items-center justify-center space-y-4 md:grid md:grid-cols-2 md:space-y-0">
      <LoginForm />
      <div className="relative hidden h-full w-full md:block">
        <Image
          src={"/images/bg-login.png"}
          fill
          priority
          className="object-cover"
          alt="Preny register background"
        />
      </div>
    </div>
  );
};

export default LoginPage;
