function Footer() {
  return (
    <footer className="text-[10px] sm:text-[14px] text-center py-4 border-t border-texto-suave/20 text-texto-suave">
      ©{new Date().getFullYear()} - Todos os direitos são reservados. Desenvolvido por{" "}
      <a className="hover:underline" href="https://www.linkedin.com/in/arturtomaz" target="_blank">
        Artur Tribeck
      </a>{" "}
      em React.
    </footer>
  );
}

export default Footer;
