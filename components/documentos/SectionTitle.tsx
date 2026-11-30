
export default function SectionTitle({ sectionTitle, sectionSubtitle} : { sectionTitle: string, sectionSubtitle : string}) {
    return (
        <div className="w-full">
            <div className="h-1 w-32 rounded-full bg-verde-claro" />
            <div className="my-4">
                <h2 className="text-2xl font-bold text-texto-escuro md:text-3xl"> {sectionTitle} </h2>
                <p className="mt-2 text-sm text-texto-escuro md:text-base"> {sectionSubtitle} </p>
            </div>
            <div className="h-1 w-full rounded-full bg-verde-claro" />
        </div>
    );
}