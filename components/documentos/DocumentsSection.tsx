import { type Document } from "@/components/documentos/Document";
import SectionTitle from "./SectionTitle";
import DocumentGroup from "./DocumentGroup";

export default function DocumentsSection({ sectionTitle, sectionSubtitle, cardTitle, documents } : { sectionTitle : string, sectionSubtitle : string, cardTitle : string, documents : Document[]}) {
    return (
        <section className="flex flex-col items-center mx-20 my-12 gap-10">
            <SectionTitle sectionTitle={sectionTitle} sectionSubtitle={sectionSubtitle} />
            <DocumentGroup title={cardTitle} documents={documents} />
        </section>
    );
}