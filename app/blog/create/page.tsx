async function saveBlog(formData: FormData) {
    "use server"
    const title = formData.get('title');
    const min_content = formData.get('min_content');
    const max_content = formData.get('max_content');

    const res = await fetch("http://localhost:8000/api/admin/blog",
        {
            method: "POST",
            headers:{
                "Content-Type":"application/json",
                "Accept":"application/json",
            },
            body:JSON.stringify({
                title,
                min_content,
                max_content,
            }),
        }

    );
    if(!res.ok){
        throw new Error("عملیات با خطا مواجه شد!");
    }
}

export default function CreateBlog() {
    return (
        <>
            <form action={saveBlog} className="bg-red-300 flex flex-col gap-4 pt-6">
                <div>
                    <input type="text" name="title" className="bg-gray-200" />
                </div>
                <div>
                    <textarea name="min_content" id="" className="bg-gray-200"></textarea>
                </div>
                <div>
                    <textarea name="max_content" id="" className="bg-gray-200"></textarea>
                </div>
                <div>
                    <input type="submit" value="ارسال" className="bg-green-200" />
                </div>
            </form>
        </>
    );
}