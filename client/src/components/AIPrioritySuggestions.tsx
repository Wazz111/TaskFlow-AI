
import { useState } from "react";
import { api } from "../services/api";

type Priority = "LOW" | "MEDIUM" | "HIGH";

interface TaskPreview {
  id: string;
  title: string;
  priority: Priority;
}

interface PrioritySuggestion {
  taskId: string;
  suggestedPriority: Priority;
  reason: string;
}

interface PriorityResponse {
  suggestions: PrioritySuggestion[];
}

interface Props {
  tasks: TaskPreview[];
  onTasksUpdated: () => Promise<void>;
}

function AIPrioritySuggestions({
  tasks,
  onTasksUpdated,
}: Props) {
  const [suggestions, setSuggestions] = useState<
    PrioritySuggestion[]
  >([]);

  const [analyzing, setAnalyzing] = useState(false);
  const [applyingId, setApplyingId] = useState<
    string | null
  >(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleAnalyze = async () => {
    if (analyzing || applyingId !== null) return;

    setAnalyzing(true);
    setError("");
    setMessage("");
    setSuggestions([]);

    try {
      const data: PriorityResponse = await api(
        "/ai/priorities",
        {
          method: "POST",
        }
      );

      setSuggestions(data.suggestions);

      if (data.suggestions.length === 0) {
        setMessage(
          "No active tasks need priority analysis."
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to analyze task priorities."
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleApply = async (
    suggestion: PrioritySuggestion
  ) => {
    if (analyzing || applyingId !== null) return;

    setApplyingId(suggestion.taskId);
    setError("");
    setMessage("");

    try {
      await api(`/tasks/${suggestion.taskId}`, {
        method: "PUT",
        body: JSON.stringify({
          priority: suggestion.suggestedPriority,
        }),
      });

      setSuggestions((current) =>
        current.filter(
          (item) =>
            item.taskId !== suggestion.taskId
        )
      );

      await onTasksUpdated();

      setMessage("Task priority updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update task priority."
      );
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <h2>AI Priority Assistant</h2>
        <p>
          Let Gemini suggest which tasks deserve
          your attention first.
        </p>
      </div>

      <button
        className="primary-button"
        type="button"
        onClick={handleAnalyze}
        disabled={analyzing || applyingId !== null}
      >
        {analyzing
          ? "Analyzing Tasks..."
          : "✨ Analyze My Tasks"}
      </button>

      {error && (
        <p className="dashboard-error" role="alert">
          {error}
        </p>
      )}

      {message && (
        <p role="status">{message}</p>
      )}

      {suggestions.length > 0 && (
        <div className="ai-suggestion-list">
          <h3>Priority Recommendations</h3>

          {suggestions.map((suggestion) => {
            const task = tasks.find(
              (item) => item.id === suggestion.taskId
            );

            if (!task) return null;

            const unchanged =
              task.priority ===
              suggestion.suggestedPriority;

            return (
              <div
                className="ai-suggestion-card"
                key={suggestion.taskId}
              >
                <h3>{task.title}</h3>

                <p>
                  Current: {task.priority}
                </p>

                <p>
                  Suggested:{" "}
                  <strong>
                    {suggestion.suggestedPriority}
                  </strong>
                </p>

                <p>{suggestion.reason}</p>

                {unchanged ? (
                  <p>
                    Already matches the recommendation.
                  </p>
                ) : (
                  <button
                    className="primary-button"
                    type="button"
                    disabled={
                      analyzing || applyingId !== null
                    }
                    onClick={() =>
                      handleApply(suggestion)
                    }
                  >
                    {applyingId === suggestion.taskId
                      ? "Applying..."
                      : "Apply Recommendation"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default AIPrioritySuggestions;
