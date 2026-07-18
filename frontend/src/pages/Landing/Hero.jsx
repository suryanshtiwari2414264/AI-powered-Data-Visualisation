import { FaArrowRight, FaPlayCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Container from "../../components/ui/Container";

function Hero() {
  return (
    <section className="bg-slate-50 min-h-[90vh] flex items-center">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge>
              🚀 AI Powered Analytics Platform
            </Badge>

            <h1 className="mt-6 text-6xl font-extrabold text-slate-900 leading-tight">
              Upload Data.
              <br />
              Generate
              <span className="text-blue-600"> Beautiful Insights.</span>
            </h1>

            <p className="mt-8 text-xl text-slate-600">
              Upload CSV or Excel datasets and instantly generate
              interactive charts, statistical summaries, AI insights,
              and downloadable reports.
            </p>

            <div className="flex gap-4 mt-10">

              <Link to="/signup">
                <Button>
                  Get Started
                </Button>
              </Link>

              <button className="flex items-center gap-2 text-slate-700 font-semibold">

                <FaPlayCircle />

                Watch Demo

              </button>

            </div>
          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <Card>

              <h3 className="text-xl font-bold mb-6">
                Dashboard Preview
              </h3>

              <div className="grid grid-cols-2 gap-4">

                <div className="bg-blue-100 rounded-xl p-6">
                  <p className="text-sm text-slate-600">
                    Datasets
                  </p>

                  <h2 className="text-3xl font-bold">
                    1,248
                  </h2>
                </div>

                <div className="bg-green-100 rounded-xl p-6">
                  <p className="text-sm text-slate-600">
                    Accuracy
                  </p>

                  <h2 className="text-3xl font-bold">
                    98%
                  </h2>
                </div>

                <div className="col-span-2 h-48 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold">
                  Interactive Charts
                </div>

              </div>

            </Card>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;