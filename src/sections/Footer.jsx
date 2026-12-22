function Footer() {
  return (
    <footer className="text-[10px] sm:text-[14px] text-center py-4 border-t border-[#A7A7A7]/20 text-[#A7A7A7]">
      ©{new Date().getFullYear()} - Todos os direitos são reservados. Desenvolvido por{" "}
      <a className="hover:underline" href="https://www.linkedin.com/in/arturtomaz" target="_blank">
        Artur Tribeck
      </a>{" "}
      em React.
    </footer>
  );
}

export default Footer;
