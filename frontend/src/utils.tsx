// Function to get appropriate pronouns based on gender
export const getPronouns = (gender?: string) => {
  if (!gender) {
    return { subjective: "they", objective: "them", possessive: "their" };
  }

  const lowerGender = gender.toLowerCase();

  if (lowerGender === "male") {
    return { subjective: "he", objective: "him", possessive: "his" };
  } else if (lowerGender === "female") {
    return { subjective: "she", objective: "her", possessive: "her" };
  }

  // Default to gender-neutral pronouns for any other values
  return { subjective: "they", objective: "them", possessive: "their" };
};

// Function to render heading with emphasis
export const renderHeadingWithEmphasis = (text: string, emphasis: string) => {
  if (!text || !emphasis) {
    return text;
  }

  // Trim the emphasis phrase
  const emphasisPhrase = emphasis.trim();

  if (emphasisPhrase.length === 0) {
    return text;
  }

  // Escape special regex characters in the emphasis phrase
  const escapedPhrase = emphasisPhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // Create a regex pattern that matches the exact phrase (case insensitive)
  const pattern = new RegExp(`(${escapedPhrase})`, "gi");

  // Split the text by the pattern while keeping the matched phrase
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, index) => {
        // Check if this part matches the emphasis phrase (case insensitive)
        const shouldEmphasize = part.toLowerCase() === emphasisPhrase.toLowerCase();

        return shouldEmphasize ? (
          <strong key={index} style={{ fontWeight: 700 }}>
            {part}
          </strong>
        ) : (
          part
        );
      })}
    </>
  );
};
