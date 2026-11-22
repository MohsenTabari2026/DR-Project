import Styles from '@/Styles/aaa.module.css'
export default function(){
    return(
        <>
        <div className={Styles.p}>World</div>

        {/* حالت های استایل دهی به کلس های دو حرفی */}
        
        <div className={Styles['jeep-wow']}>World</div>
        <div className={Styles.jeep_wow}>World</div>
        </>
    );
}