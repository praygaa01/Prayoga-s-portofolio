import Link from "next/link";

const steps = [
  { value: "$34.81", text: "How much more voucher households spent each week, before any campaign began" },
  { value: "$7.48", text: "The gap during the campaign, compared with similar households" },
  { value: "$0.69", text: "What is left after subtracting the gap that was already there" },
];

/** The bars land here as three rows. Their number, not their height, is the amount. */
export function Proof() {
  return (
    <figure className="mt-20 lg:mt-32">
      <div data-stage="proof" className="grid h-[33rem] grid-rows-3 sm:h-[30rem] lg:h-[36rem]">
        {steps.map((step) => (
          <div key={step.value} className="sm:flex sm:items-baseline sm:gap-x-6">
            <p className="text-3xl font-[560] tracking-tight lg:text-5xl">{step.value}</p>
            <p className="mt-1 leading-snug text-muted lg:text-lg">{step.text}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-8 text-sm text-muted">
        The same 340 bars, about $0.13 each. From{" "}
        <Link href="/work/voucher-loyalty-analysis" className="link text-paper">
          Do Vouchers Drive Purchases?
        </Link>{" "}
        The last amount has a 95% interval from -$0.59 to $1.98, so it may well be zero.
      </figcaption>
    </figure>
  );
}
