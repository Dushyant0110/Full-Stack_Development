export default function test(){
    let title1 = "Title 1" , title2="Title 2" , para="Paragraph"; 
    let img = "https://picsum.photos/200";
    let imaglt = "Picsum Photos";
    return (
        <>
        <h1 style={{backgroundColor: "black",color: "white"}}>{title1}</h1>
        <h2>title2</h2>
        <p>{para}</p>
        <img src={img} alt={imglt} />
        </>
    )
} 