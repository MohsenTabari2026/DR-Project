import { revalidatePath } from "next/cache";

async function updateBlog(formData: FormData) {
    "use server"
    const title = formData.get('title');
    const min_content = formData.get('min_content');
    const max_content = formData.get('max_content');
    const id = formData.get('id');

    const res = await fetch(`http://localhost:8000/api/admin/blog/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify({
                title,
                min_content,
                max_content,
            }),
        }

    );
    if (!res.ok) {
        throw new Error("عملیات با خطا مواجه شد!");
    }
    revalidatePath('');
}

async function getBlog(id: any) {
    const res = await fetch(`http://localhost:8000/api/admin/blog/${id}/edit`,
        { cache: 'no-store' }
    )
    if (!res.ok) {
        return [];
    }
    return res.json();
}



export default async function EditBlog({ params }: any) {
    const id = (await params).id;
    const post = await getBlog(id);
    const data = post.data;
    return (
        <>
            <form action={updateBlog} className="bg-red-300 flex flex-col gap-4 pt-6">
                <div>
                    <input type="hidden" name="id" value={data.id} />
                </div>
                <div>
                    <input type="text" name="title" className="bg-gray-200" defaultValue={data.title} />
                </div>
                <div>
                    <textarea name="min_content" id="" className="bg-gray-200" defaultValue={data.min_content}></textarea>
                </div>
                <div>
                    <textarea name="max_content" id="" className="bg-gray-200" defaultValue={data.max_content}></textarea>
                </div>
                <div>
                    <input type="submit" value="ارسال" className="bg-green-200" />
                </div>
            </form>
        </>
    );
}