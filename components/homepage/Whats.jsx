export default function Whats() {
    return (
        
        <section className="max-w-9/10 mx-auto mt-10">
            <div className="grid grid-cols-8 grid-rows-6 gap-4 ">
                <div className="col-span-4 row-span-6  flex items-center justify-center p-4">
                    <div className="text-center">
                        <h3 className="text-right font-bold text-[25px]">
                            ما چه کاری انجام میدهیم ؟
                        </h3>
                        <div className="text-justify pt-5">
                            آیا به دنبال یک راه حل برای مدیریت بهتر کارهای روانشناسی خود هستید؟ ما اینجا هستیم تا به شما کمک کنیم. با استفاده از خدمات ما، می‌توانید پرسشنامه‌ها، آزمون‌ها و نظرسنجی‌های آنلاین را به راحتی ایجاد و مدیریت کنید. همچنین، با دسترسی به دانشنامه‌های تخصصی، می‌توانید اطلاعات مورد نیاز خود را به سرعت پیدا کنید.
                        </div>
                    </div>
                </div>
                <div className="row-span-2 col-start-7 row-start-2 rounded-[15px]">
                    <img src="https://picsum.photos/200/300/" alt="Whats Image" className="rounded-[15px]"/>
                </div>
                <div className="row-span-2 col-start-8 row-start-3">
                    <img src="https://picsum.photos/200/300/" alt="Whats Image"  className="rounded-[15px]"/>
                </div>
                <div className="row-span-2 col-start-6 row-start-3">
                    <img src="https://picsum.photos/200/300/" alt="Whats Image" className="rounded-[15px]"/>
                </div>
            </div>

        </section>
    );
}