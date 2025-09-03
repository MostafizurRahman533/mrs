import CheckinStats from "@/components/checkin/CheckinStats";
import Header from "@/components/shared/Header";
import MainNav from "@/components/shared/MainNav";
import BigCalendarIcon from "@/assets/images/check-in/check-in-calendar.png";
import { motion } from "framer-motion";
import RankBronzeImage from "@/assets/images/wheel/rank-bronze.png";
import rectangle1622Img from "@/assets/images/wheel/rectangle-1622.svg";
import rectangle1626Img from "@/assets/images/wheel/rectangle-1626.svg";
import rectangle1627Img from "@/assets/images/wheel/rectangle-1627.svg";
import imgage42_4 from "@/assets/images/wheel/42-4.png";
import imgage60_3 from "@/assets/images/wheel/60-3.png";

const records = [
  { date: "2525-06-26 18:58:01", day: "Check In Day 1", token: "1.00" },
  { date: "2525-06-26 18:58:01", day: "Check In Day 2", token: "1.00" },
  { date: "2525-06-26 18:58:01", day: "Check In Day 3", token: "3.00" },
  { date: "2525-06-26 18:58:01", day: "Check In Day 4", token: "1.00" },
  { date: "2525-06-26 18:58:01", day: "Check In Day 5", token: "3.00" },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

const bonusSectionVariants = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
      delay: 0.3,
    },
  },
};

const calendarIconVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    rotate: -10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 20,
      delay: 0.5,
    },
  },
};

const recordsHeaderVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
      delay: 0.6,
    },
  },
};

const recordItemVariants = {
  hidden: {
    opacity: 0,
    x: -50,
    scale: 0.95,
  },
  visible: (index) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      delay: 0.7 + index * 0.1,
    },
  }),
};

export default function CheckinPage() {
  return (
    <>
      <title>Daily Check-in - MRS</title>
      <motion.main
        className="h-svh w-full max-w-sm mx-auto relative flex flex-col"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <Header />
        </motion.div>

        {/* Section 1: Check in */}
        <motion.div variants={itemVariants}>
          <CheckinStats />
        </motion.div>
        <div className="relative w-full h-[54px] mt-[20px]">
          <div className="w-full h-[54px]">
            <div className="relative w-full h-[63px]">
              <img
                className="absolute w-full h-[61px] top-0.5 left-0"
                alt="Rectangle"
                src={rectangle1622Img}
              />

              <img
                className="absolute w-[70%] h-[17px] top-[18px] left-[50%] -translate-x-1/2"
                alt="Rectangle"
                src={rectangle1626Img}
              />

              <img
                className="absolute w-[40%] h-[15px] top-[19px] left-[36%] -translate-x-1/2"
                alt="Rectangle"
                src={rectangle1627Img}
              />

              <img
                className="absolute w-[54px] h-[54px] top-0 left-[3px]"
                alt="Bronze"
                src={RankBronzeImage}
              />

              <p className="absolute top-5 left-[40%] -translate-x-1/2 [font-family:'Inter',Helvetica] font-semibold text-white text-[10px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
                Your points balance is 2,000
              </p>
            </div>
          </div>
        </div>
        <div className="relative w-[118px] h-[35px] mt-[20px]">
          <div className="absolute w-[109px] h-[19px] top-2 left-[9px] rounded-[3px] overflow-hidden border border-solid border-[#d99023]">
            <div className="absolute top-1 left-8 [font-family:'Poppins',Helvetica] font-medium text-[#d99023] text-[8px] text-center tracking-[0] leading-[9.6px] whitespace-nowrap">
              8,888
            </div>
          </div>

          <div className="absolute w-[38px] h-[35px] top-0 left-0">
            <div className="relative h-[35px]">
              <img
                className="absolute w-[31px] h-8 top-0 left-2"
                alt="Element"
                // src="/images/42-4.png"
                src={imgage42_4}
              />

              <img
                className="absolute w-[31px] h-[31px] top-1 left-0 object-cover"
                alt="Element"
                // src="/images/60-3.png"
                src={imgage60_3}
              />
            </div>
          </div>
        </div>
        <motion.section className="mt-8 px-12" variants={bonusSectionVariants}>
          <div className="flex items-center justify-between">
            <motion.div
              className="text-gradient text-xl font-semibold"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Check In <br /> Bonus
            </motion.div>
            <motion.div
              variants={calendarIconVariants}
              whileHover={{
                scale: 1.1,
                rotate: 5,
                transition: { type: "spring", stiffness: 300 },
              }}
              whileTap={{ scale: 0.95 }}
            >
              <img src={BigCalendarIcon} alt="" />
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          className="mt-6 px-2"
          initial="hidden"
          animate="visible"
          style={{ paddingBottom: "30%" }}
        >
          <motion.h2
            className="text-white text-lg font-medium mb-3"
            variants={recordsHeaderVariants}
          >
            Check In Record
          </motion.h2>
          <div className="space-y-3 text-[10px]">
            {records.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-between checkin-table-row-gradient text-white px-4 py-3 shadow"
                custom={index}
                variants={recordItemVariants}
                whileHover={{
                  scale: 1.02,
                  x: 5,
                  transition: { type: "spring", stiffness: 300 },
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="">{item.date}</span>
                <span className="">{item.day}</span>
                <motion.span
                  className=""
                  whileHover={{
                    scale: 1.1,
                    color: "#ffd700",
                    transition: { duration: 0.2 },
                  }}
                >
                  You Get {item.token} Token
                </motion.span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <MainNav />
      </motion.main>
    </>
  );
}
