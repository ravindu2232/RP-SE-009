import { createClient } from "@supabase/supabase-js"

const anon_key = "REDACTED_CREDENTIAL"
const supabase_url = "https://vithtsgezrgobdyloldb.supabase.co"

const supabase = createClient(supabase_url,anon_key)

   

export default function mediaUpload(file){


    return new Promise((resolve,reject)=>{


    if(file == null){
        reject("no file selected")
    }else{

        const timestamp = new Date().getTime();
        const fileName = timestamp + file.name
        supabase.storage.from("images").upload(fileName,file, {
        cacheControl: '3600',
        upsert: false,
        }).then(()=>{
        const publicUrl = supabase.storage.from("images").getPublicUrl(fileName).data.publicUrl;
        resolve(publicUrl)
        }).catch(()=>{
        reject("Error uploading file")
        })

    }
    

    });


    
}