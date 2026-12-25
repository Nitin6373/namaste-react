import Button from "./Button"

const ButtonList = () => {
    const list = ["All", "Gaming", "News", "Cricket", "Bigg Boss","Music","Kapil Sharma","Sitcoms","Live"]
    return (
        <div>
            {
                list.map(item => (
                    <Button key={item} name={item} />
                ))
            }
        </div>
    )
}
export default ButtonList