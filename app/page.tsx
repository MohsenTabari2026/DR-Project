// import Styles from '@/Styles/home.module.css';
import Styles from '@/Styles/home.module.css'
import Header from '@/componen/header';
import Footer from '@/componen/footer';
import LinkRight from '@/componen/linkright';
export default function Home(){
  return(
    <>
    <div className={Styles.container}>
      <Header/>
      <div className={Styles.main}>
        <div className={Styles.main_right}>
        <LinkRight>محصولات</LinkRight>
        <LinkRight>دسته بندی</LinkRight>
        <LinkRight>درباره</LinkRight>
         <LinkRight>متن</LinkRight>
        </div>
      </div>
      <Footer/>
    </div>
    </>
  );
}