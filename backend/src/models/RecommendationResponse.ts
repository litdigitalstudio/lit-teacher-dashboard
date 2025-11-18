import { ArrayOf, Property, Required } from "@tsed/schema";

export class FocusStudent {
  @Required()
  @Property()
  student_id: string;

  @Required()
  @Property()
  student_name: string;

  @Property()
  student_color?: string;
}

export class RecommendationWhatToDo {
  @Required()
  @Property()
  planned_routine: string;

  @Required()
  @Property()
  @ArrayOf(String)
  listen_for: string[];
}

export class RecommendationNextTry {
  @Required()
  @Property()
  title: string;

  @Required()
  @Property()
  subtitle: string;
}

export class RecommendationHow {
  @Required()
  @Property(String)
  steps: string[];
}

export class RecommendationResponse {
  @Required()
  @Property()
  routine_title: string;

  @Required()
  @Property(FocusStudent)
  @ArrayOf(FocusStudent)
  students_to_focus: FocusStudent[];

  @Required()
  @Property()
  what_to_do: RecommendationWhatToDo;

  @Required()
  @Property()
  next_try: RecommendationNextTry;

  @Required()
  @Property()
  how: RecommendationHow;

  @Required()
  @Property(String)
  @ArrayOf(String)
  look_and_listen_for: string[];

  @Required()
  @Property(String)
  @ArrayOf(String)
  release_to_students: string[];

  @Required()
  @Property()
  why_this_works: string;
}
