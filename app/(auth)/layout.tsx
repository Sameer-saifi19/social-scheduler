import Center from "@/components/layout/center";

type Props = {
  children: React.ReactNode;
};

export default function AuthLayout({ children }: Props) {
  return (
    <>
      <Center>{children}</Center>
    </>
  );
}
