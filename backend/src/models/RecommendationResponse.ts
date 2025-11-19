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

  @Property()
  student_confusion?: string;
}

export class RecommendationHow {
  @Required()
  @Property(String)
  steps: string[];
}

export class RecommendationWhatToDo {
  @Required()
  @Property()
  title: string;

  @Required()
  @Property()
  title_emphasis: string;

  @Required()
  @Property()
  how: RecommendationHow;
}

export class RecommendationResponse {
  @Property()
  class_id?: string;

  @Property()
  error_type_id?: string;

  @Property()
  error_type_name?: string;

  @Required()
  @Property()
  routine_title: string;

  @Required()
  @Property()
  routine_title_emphasis: string;

  @Required()
  @Property(FocusStudent)
  @ArrayOf(FocusStudent)
  students_to_focus: FocusStudent[];

  @Required()
  @Property()
  what_to_do: RecommendationWhatToDo;

  @Required()
  @Property(String)
  @ArrayOf(String)
  look_and_listen_for: string[];

  @Required()
  @Property()
  why_this_works: string;
}
