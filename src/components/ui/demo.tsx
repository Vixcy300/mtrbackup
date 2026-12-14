import { SystemMessage } from "@/components/ui/system-message";

export default function SystemMessageDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SystemMessage variant="action">
        This conversation is visible to your team. Avoid sharing sensitive
        personal data.
      </SystemMessage>

      <SystemMessage variant="warning" fill>
        Context window is close to the limit. Summarize the conversation or
        archive older messages.
      </SystemMessage>

      <SystemMessage
        variant="error"
        cta={{ label: "Retry", onClick: () => {} }}
      >
        The tool integration failed. Review the API credentials before retrying
        the request.
      </SystemMessage>
    </div>
  );
}
