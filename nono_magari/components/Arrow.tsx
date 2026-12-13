type Props = {
  /** 外のサイトや別タブへ出るリンクは、斜め上を向いた矢印にする */
  external?: boolean;
  className?: string;
};

/** リンクの行やボタンに添える、細い線の矢印 */
export function Arrow({ external = false, className = "" }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 12"
      width="28"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={`shrink-0 ${external ? "-rotate-45" : ""} ${className}`}
    >
      <path d="M0 6h27M22 1l5 5-5 5" />
    </svg>
  );
}
