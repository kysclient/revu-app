import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { Icon } from "../ui/Icon";
import { Card } from "../ui/Card";

const steps = [
  {
    icon: "search",
    title: "마음에 드는 캠페인 찾기",
    description:
      "카테고리, 지역, 보상 가치별로 정리된 캠페인 중 원하는 체험을 선택하세요.",
    tint: "bg-primary-container text-on-primary-container",
  },
  {
    icon: "edit_note",
    title: "1분 만에 지원하기",
    description:
      "프로필이 자동으로 연동되어 따로 입력할 필요 없어요. 간단한 소개만 추가하면 끝.",
    tint: "bg-secondary-container text-on-secondary-container",
  },
  {
    icon: "redeem",
    title: "체험하고 보상 받기",
    description:
      "선정되면 제품/서비스를 체험하고, 자유로운 형식으로 후기를 등록하세요.",
    tint: "bg-tertiary-container text-on-tertiary-container",
  },
  {
    icon: "link",
    title: "후기 자동 연동",
    description:
      "네이버 블로그·인스타그램에 올린 후기가 자동으로 캠페인에 연결돼요.",
    tint: "bg-primary-container text-on-primary-container",
  },
];

export function HowItWorks() {
  return (
    <section className="pt-20 md:pt-28">
      <Container>
        <SectionHeader
          align="left"
          eyebrow="How it works"
          title={
            <>
              누구나 4단계로 <span className="text-primary">리뷰어가 돼요</span>
            </>
          }
          description="복잡한 절차 없이, 가입부터 후기 연동까지 모두 자동화했어요."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {steps.map((s, i) => (
            <Card
              key={s.title}
              variant="filled"
              className="p-6 md:p-7 flex flex-col gap-5 relative"
            >
              <span className="absolute top-5 right-5 text-[13px] font-bold tracking-[0.18em] text-on-surface-variant tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.tint}`}
              >
                <Icon name={s.icon} size={28} filled />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold tracking-tight text-on-surface">
                  {s.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {s.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
