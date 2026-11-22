import Styles from "@/Styles/aaa.module.css";
export default function LinkRight({children='',url=''}){
    return(
        <>
        <a href={url}>
        <div className={Styles.link_right}>
            {children}
        </div>
        </a>   
        </>
    );
}