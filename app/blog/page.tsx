import DeleteBlog from "@/componen/deleteBlog";
import Link from "next/link";
async function getBlog(){
    const res = await fetch("http://localhost:8000/api/admin/blog",
        {cache:'no-store'}
    );

    if(!res.ok){
        return[];
    }
    return res.json();
}

export default async function Blog(){
    const res = await getBlog();
    const posts = res.data;
    return(
        <>
        <table>
            <thead>
                <tr>
                    <td>id</td>
                    <td>عنوان</td>
                    <td>متن کوتاه</td>
                    <td>متن بلند</td>
                    <td>حذف</td>
                    <td>ویرایش</td>
                </tr>
            </thead>
            <tbody className="gap-1">
                {
                posts.map((post:{id:number , title:string , min_content:string , max_content:string})=>(
                    <tr key={post.id} className="bg-red-300">
                        <td>
                            {post.id}
                        </td>
                        <td>
                            {post.title}
                        </td>
                        <td>
                            {post.min_content}
                        </td>
                        <td>
                            {post.max_content}
                        </td>
                        <td>
                            <DeleteBlog id={post.id}/>
                        </td>
                        <td>
                            <Link href={`blog/${post.id}`}>ویرایش</Link>
                        </td>
                    </tr>
                ))
                }
            </tbody>
        </table>
        </>
    );
}