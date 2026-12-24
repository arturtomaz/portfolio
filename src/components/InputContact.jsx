function InputContact(props) {
  return (
    <div>
      <input
        className="w-full bg-texto/10 rounded-[15px] text-[12px] sm:text-[15px] border-texto-suave/20 border-[1px] hover:border-verde-claro px-4 py-2 sm:px-8 sm:py-4 focus:outline-2 focus:outline-verde transition-all duration-200"
        type={props.type}
        name={props.name}
        placeholder={props.placeholder}
        required
      />
    </div>
  );
}

export default InputContact;
