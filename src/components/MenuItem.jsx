function MenuItem(props) {
    return (
        <li>
            <h1>
                <a   href={props.link} className="whitespace-nowrap text-verde-palido hover:text-texto transition-colors duration-300">
                    {props.name}
                </a>
            </h1>
        </li>
    );
}

export default MenuItem;