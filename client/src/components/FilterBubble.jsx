export default function FilterBubble({name, style, clicked}) {

    return (
        <button className={style} onClick={clicked}> {name} </button>
    )
}
