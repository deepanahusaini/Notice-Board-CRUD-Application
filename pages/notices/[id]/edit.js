import Layout from "@/components/Layout";
import NoticeForm from "@/components/NoticeForm";
import prisma from "@/lib/prisma";

export async function getServerSideProps(context) {
  const id = parseInt(context.params.id, 10);

  if (isNaN(id)) {
    return { notFound: true };
  }

  const notice = await prisma.notice.findUnique({ where: { id } });

  if (!notice) {
    return { notFound: true };
  }

  return {
    props: {
      notice: JSON.parse(JSON.stringify(notice)),
    },
  };
}

export default function EditNotice({ notice }) {
  return (
    <Layout title={`Edit: ${notice.title} — Notice Board`}>
      <div className="max-w-2xl mx-auto">
        {/* Page header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-extrabold text-text-primary tracking-tight">
            Edit Notice
          </h1>
          <p className="mt-1 text-text-secondary text-sm">
            Update the notice details below and save your changes.
          </p>
        </div>

        {/* Form card */}
        <div className="bg-surface-card border border-border-default rounded-2xl p-6 sm:p-8 shadow-xl">
          <NoticeForm notice={notice} />
        </div>
      </div>
    </Layout>
  );
}
