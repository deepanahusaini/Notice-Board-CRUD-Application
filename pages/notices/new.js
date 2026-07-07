import Layout from "@/components/Layout";
import NoticeForm from "@/components/NoticeForm";

export default function NewNotice() {
  return (
    <Layout title="Add Notice — Notice Board">
      <div className="max-w-2xl mx-auto">
        {/* Page header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-extrabold text-text-primary tracking-tight">
            Add New Notice
          </h1>
          <p className="mt-1 text-text-secondary text-sm">
            Fill out the form below to post a new notice on the board.
          </p>
        </div>

        {/* Form card */}
        <div className="bg-surface-card border border-border-default rounded-2xl p-6 sm:p-8 shadow-xl">
          <NoticeForm />
        </div>
      </div>
    </Layout>
  );
}
