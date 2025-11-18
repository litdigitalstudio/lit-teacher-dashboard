import { Check, CircleHelp } from "lucide-react";
import { Fragment } from "react";

interface ShoutOutData {
  student_initials: string;
  student_color: string;
  student_name: string;
  shoutout: string;
}

const shoutOutsData: ShoutOutData[] = [
  {
    student_initials: "MG",
    student_color: "rgb(231, 76, 60)",
    student_name: "Mateo",
    shoutout: "Mateo met his completion goal for the last 5 days!"
  },
  {
    student_initials: "DT",
    student_color: "rgb(230, 126, 34)",
    student_name: "Darius",
    shoutout: "Darius met his completion goal for the last 5 days!"
  },
  {
    student_initials: "RP",
    student_color: "rgb(22, 160, 133)",
    student_name: "Rhea",
    shoutout: 'Rhea mastered a new sound/spelling pattern this week: /m/ spelled <span style="font-style: italic">m</span>!'
  },
  {
    student_initials: "EV",
    student_color: "rgb(155, 89, 182)",
    student_name: "Elena",
    shoutout: "Last week, Elena scored 65% on average during Daily Challenge. This week, her average is at 95%!"
  },
  {
    student_initials: "AP",
    student_color: "rgb(236, 64, 122)",
    student_name: "Aaliyah",
    shoutout: "Aaliyah scored 92% on yesterday's Daily Challenge!"
  }
];

const renderShoutOutText = (shoutout: string, studentName: string) => {
  const parts = shoutout.split(studentName);

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <span style={{ fontWeight: 700 }}>{studentName}</span>}
          <span dangerouslySetInnerHTML={{ __html: part }} />
        </Fragment>
      ))}
    </>
  );
};

export default function ShoutOuts() {
  return (
    <div
      data-slot="card"
      className="bg-card text-card-foreground gap-6 rounded-xl p-6 flex flex-col relative border border-gray-300"
      style={{ flex: "1 1 0%", display: "flex", flexDirection: "column" }}
    >
      <p className="mb-6 text-left" style={{ fontSize: "16px", fontWeight: 600 }}>
        These students are ready for a shoutout!
      </p>
      <div className="space-y-0 overflow-y-auto flex-1">
        {shoutOutsData.map((student, index) => (
          <div
            key={student.student_initials}
            className={`flex items-center gap-4 py-4 ${index < shoutOutsData.length - 1 ? "border-b-2" : ""}`}
            style={index < shoutOutsData.length - 1 ? { borderColor: "rgb(225, 245, 254)" } : undefined}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: student.student_color }}
            >
              <span className="text-white text-xs" style={{ fontWeight: 600 }}>
                {student.student_initials}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm">{renderShoutOutText(student.shoutout, student.student_name)}</p>
            </div>
            <div className="flex-shrink-0">
              <label className="cursor-pointer inline-block group">
                <input type="checkbox" className="sr-only" />
                <div className="bg-gray-100 group-has-[:checked]:bg-black group-has-[:checked]:text-white size-4 shrink-0 rounded-[4px] hover:rounded-lg border border-gray-200 group-has-[:checked]:border-black shadow-xs outline-none flex items-center justify-center transition-colors">
                  <Check className="size-3.5 hidden group-has-[:checked]:block" />
                </div>
              </label>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-2 mt-6 pt-4 border-t border-gray-200">
        <CircleHelp className="text-gray-400 mt-0.5 flex-shrink-0" size={16} aria-hidden="true" />
        <p className="text-xs text-gray-600" style={{ fontWeight: 400 }}>
          We rotate your Shout Out recommendations so every student gets some shine regularly. The students above were recommended for a
          Shout Out over 10 days ago.
        </p>
      </div>
    </div>
  );
}
