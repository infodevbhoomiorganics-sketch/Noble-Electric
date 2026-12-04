export interface Review {
  name: string;
  when: string;
  text: string;
  rating: number;
}

export const GOOGLE_RATING = '5.0';
export const GOOGLE_REVIEW_COUNT = 8;

/** Verified Google reviews for Noble Electric (supplied by the business). */
export const REVIEWS: Review[] = [
  {
    name: 'Rhonda Baker',
    when: '6 months ago',
    rating: 5,
    text: 'We were very happy with the service we received when extra lines were added to our home office. The electrician worked quickly, professionally, and knew what he was doing. They did a great job on the fitting even though they worked quickly.',
  },
  {
    name: 'Edna Martinez',
    when: '6 months ago',
    rating: 5,
    text: 'Best service on our electrical repair and breaker optimisation project. They replaced dangerous parts with brand-new switches that work well with current appliances. The whole procedure was smooth, straightforward, and worry-free.',
  },
  {
    name: 'Robert Dahl',
    when: '6 months ago',
    rating: 5,
    text: 'This electrician firm provided an exceptional experience. We were very satisfied with the outcomes of the lighting installation job that we had arranged. Everything went off without a hitch.',
  },
  {
    name: 'Jessica Cuellar',
    when: '6 months ago',
    rating: 5,
    text: 'Expert, well-informed, and personable. Everything works wonderfully, and the electrical installation was done correctly.',
  },
  {
    name: 'Ashley Snyder',
    when: '9 hours ago',
    rating: 5,
    text: 'I had a great time working with this electrician. They were friendly, helpful, and professional. Communication made setting up electricity work easy. I would suggest them for electricity work in homes.',
  },
  {
    name: 'Edward Goosby',
    when: 'a day ago',
    rating: 5,
    text: "I liked how professional this electrician was. Staff that is knowledgeable and helpful. They said a lot about the wiring job. There was good communication. Excellent electrical work.",
  },
  {
    name: 'Grace Conley',
    when: '2 days ago',
    rating: 5,
    text: 'Great service from an electrician you can trust. The electrician showed up on time and was careful with my things. They took the time to talk to me and answer my questions about the work that was being done. Everything was taken care of well. I have no doubts about recommending this business.',
  },
  {
    name: 'Lorraine Scott',
    when: 'a week ago',
    rating: 5,
    text: 'Very pleased with the service. The staff was prompt and reliable, making the electrical work simple to schedule.',
  },
];
