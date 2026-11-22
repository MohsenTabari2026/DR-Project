'use client'
export default function DeleteBlog({id}:{id:number}){

    async function handleDelete(){
        if(confirm('با حذف موافق هستید؟')){
            const res= await fetch (`http://localhost:8000/api/admin/blog/${id}`,{
                method:"DELETE",
            });
            if(res.ok){
                location.reload();
            }else{
                alert('خطای دیتابیس!');
            }
        }
    }
    return(
        <>
            <button onClick={handleDelete}>
                حذف
            </button>
        </>
    )
}