"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/page-shell";
type GalleryImage = {
  id: number;
  src: string;
  thumbnail?: string;
  alt: string;
  caption: string;
  category: string;
};

const manateePhotos = [
 { file: 6, alt: "A Math Circle volunteer helps three students with a board game" },
 { file: 25, alt: "Students watch a Math Circle volunteer point out a ratio problem on the classroom screen" },
 { file: 36, alt: "Two Math Circle volunteers stand beside their worked example on repeating decimals" },
 { file: 4, alt: "A student writes on a worksheet while classmates work at nearby tables" },
 { file: 54, alt: "Three students work through a problem together at a table" },
 { file: 65, alt: "A volunteer and student reach across a game board to pass a piece" },
 { file: 5, alt: "A student holds a pencil and looks toward the front of the classroom" },
 { file: 68, alt: "Students bring their papers to a Math Circle volunteer at the activity table" },
 { file: 7, alt: "An adult bends over the activity table as a student examines a paper strip" },
 { file: 72, alt: "Students and volunteers work around several tables during the classroom activity" },
];

const galleryImages: GalleryImage[] = [
 ...Array.from({length:15},(_,i)=>({id:i+1,src:"/optimized/Photos/monthly_meetings/"+(i+1)+".webp",alt:"Students and volunteers at a Melbourne Math Circle library session, photo "+(i+1),caption:"Monthly meetings · Photo "+(i+1),category:"monthly-meetings"})),
 ...Array.from({length:3},(_,i)=>({id:16+i,src:"/optimized/Photos/IndiaFest/"+(i+1)+".webp",alt:"Math activities at the Melbourne Math Circle IndiaFest table, photo "+(i+1),caption:"IndiaFest · Photo "+(i+1),category:"indiafest"})),
 ...Array.from({length:7},(_,i)=>({id:19+i,src:"/optimized/Photos/university_park/"+(i+1)+".webp",alt:"Math activities at University Park Elementary, photo "+(i+1),caption:"University Park Elementary · Photo "+(i+1),category:"university-park"})),
 ...manateePhotos.map(({ file, alt }, index) => ({
  id: 26 + index,
  src: `/optimized/Photos/manatee_elementary/${file}.webp`,
  thumbnail: `/optimized/Photos/manatee_elementary/thumbs/${file}.webp`,
  alt,
  caption: `Manatee Elementary · Photo ${index + 1}`,
  category: "manatee-elementary",
 })),
];
const sections = [
 { key: "monthly-meetings", label: "Monthly meetings" },
 { key: "indiafest", label: "IndiaFest" },
 { key: "university-park", label: "University Park Elementary" },
 { key: "manatee-elementary", label: "Manatee Elementary" },
];
export default function GalleryPage() {
 const [lightboxId,setLightboxId] = useState<number|null>(null);
 const imageIndex=galleryImages.findIndex(img=>img.id===lightboxId);
 const active=galleryImages[imageIndex];
 const dialog=useRef<HTMLDivElement>(null);
 const closeButton=useRef<HTMLButtonElement>(null);
 const opener=useRef<HTMLButtonElement|null>(null);
 const navigate=useCallback((amount:number)=>setLightboxId(id=>{const index=galleryImages.findIndex(img=>img.id===id);return galleryImages[(index+amount+galleryImages.length)%galleryImages.length].id;}),[]);
 useEffect(()=>{
  if(lightboxId===null)return;
  const oldOverflow=document.body.style.overflow;
  document.body.style.overflow="hidden";
  closeButton.current?.focus();
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==="Escape")setLightboxId(null);
   if(event.key==="ArrowLeft")navigate(-1);
   if(event.key==="ArrowRight")navigate(1);
   if(event.key==="Tab") {const buttons=dialog.current?.querySelectorAll<HTMLButtonElement>("button"); if(!buttons?.length)return;const first=buttons[0],last=buttons[buttons.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  };
  window.addEventListener("keydown",onKey);
  return()=>{document.body.style.overflow=oldOverflow;window.removeEventListener("keydown",onKey);opener.current?.focus();};
 },[lightboxId!==null,navigate]);
 return <PageShell className="gallery-archive">
  <PageHero title="Event gallery">
   <p>Photos from library sessions, IndiaFest, and school visits to University Park Elementary and Manatee Elementary.</p>
   <nav className="archive-contents" aria-label="Photo collections">
    {sections.map(group => <a href={`#${group.key}`} key={group.key}>{group.label}</a>)}
   </nav>
  </PageHero>
  <div className="nav-section archive-collections">
   {sections.map(group => {
    const photos = galleryImages.filter(image => image.category === group.key);
    return (
     <section key={group.key} id={group.key}>
      <div className="archive-heading"><h2>{group.label}</h2><span className="quiet-meta">{photos.length} photos</span></div>
      <div className="archive-grid">
       {photos.map(photo => (
        <figure key={photo.id}>
         <button type="button" onClick={event => {
          opener.current = event.currentTarget;
          setLightboxId(photo.id);
         }} aria-label={`Open ${photo.caption}`}>
          <Image src={photo.thumbnail ?? photo.src} alt={photo.alt} width={600} height={450} />
         </button>
         <figcaption>{photo.caption}</figcaption>
        </figure>
       ))}
      </div>
     </section>
    );
   })}
  </div>
  {active&&<div className="archive-lightbox" role="dialog" aria-modal="true" aria-label="Image lightbox" ref={dialog} onClick={e=>{if(e.target===e.currentTarget)setLightboxId(null);}}><div className="archive-lightbox-inner"><button ref={closeButton} type="button" className="archive-close" onClick={()=>setLightboxId(null)} aria-label="Close lightbox"><X/></button><Image src={active.src} alt={active.alt} width={1200} height={900} sizes="90vw" priority/><div className="archive-lightbox-controls"><button type="button" aria-label="Previous image" onClick={()=>navigate(-1)}><ChevronLeft/>Previous</button><p>{active.caption}<br/>{imageIndex+1} / {galleryImages.length}</p><button type="button" aria-label="Next image" onClick={()=>navigate(1)}>Next<ChevronRight/></button></div></div></div>}
 </PageShell>;
}
