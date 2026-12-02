import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

/**
 * Muestra el logo segun el tema: version azul en modo claro y version
 * blanca en modo oscuro. El cambio se hace con CSS, sin JavaScript.
 */
export default function Logo({ className = "", priority = false }: LogoProps) {
  return (
    <>
      <Image
        src="/image/logo.png"
        alt=""
        aria-hidden="true"
        width={5701}
        height={6601}
        className={`dark:hidden ${className}`}
        priority={priority}
      />
      <Image
        src="/image/logo2.png"
        alt=""
        aria-hidden="true"
        width={5701}
        height={6601}
        className={`hidden dark:block ${className}`}
      />
    </>
  );
}
