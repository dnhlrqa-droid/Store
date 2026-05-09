
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLeaf,
  faTruckFast,
  faShield,
  faHeart,
  faUsers,
  faStore,
  faRotateLeft,
  faGift,
  faSmile,
} from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div dir="rtl" className="bg-gray-50 font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">عن ShopWave</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            مهمتنا تقديم منتجات مُنتقاة بعناية وعالية الجودة تُحسّن حياتك وتحافظ على كوكبنا.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">قصتنا</h2>
            <p className="text-lg leading-relaxed mb-4">
              تأسست ShopWave في 2020 بفكرة بسيطة: إنشاء وجهة تجمع بين الجودة والضمير. ما بدأ كبازار صغير محلي تحوّل إلى مجتمع عالمي يهتم بما يشتريه الناس ومصدره.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              نتعاون مع حرفيين ومصنّعين ملتزمين لتقديم منتجات متينة ومصممة بعناية وتراعي البيئة. كل منتج في مجموعتنا مُنتَقى يدويًا ليتوافق مع معاييرنا العالية في المتانة والتصميم والاستدامة.
            </p>
            <p className="text-lg leading-relaxed">
              اليوم نفتخر بخدمة مئات الآلاف من العملاء حول العالم — وما زلنا في بداية الطريق.
            </p>
          </div>
          <div className="bg-indigo-100 rounded-2xl p-8 flex justify-center items-center h-64 md:h-auto">
            <FontAwesomeIcon icon={faStore} className="text-indigo-600 text-9xl" />
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">مهمتنا وقيمنا</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <FontAwesomeIcon icon={faHeart} className="text-4xl text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">رضا العملاء</h3>
              <p className="text-gray-600">سعادتك هدفنا الدائم. نسمع لك ونتكيف ونضعك أولًا دائمًا.</p>
            </div>
            <div className="text-center p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <FontAwesomeIcon icon={faLeaf} className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">الاستدامة</h3>
              <p className="text-gray-600">نختار مواد وتغليفًا صديقًا للبيئة لحماية كوكبنا.</p>
            </div>
            <div className="text-center p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <FontAwesomeIcon icon={faShield} className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">الجودة أولًا</h3>
              <p className="text-gray-600">لا نساوم أبدًا على الحرفية. كل منتج مُصمّم ليصمد طويلًا.</p>
            </div>
            <div className="text-center p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <FontAwesomeIcon icon={faUsers} className="text-4xl text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">المجتمع</h3>
              <p className="text-gray-600">نحن أكثر من متجر — نحن مجتمع من المستهلكين الواعيين.</p>
            </div>
          </div>
        </div>
      </section>
 
{/* Why Choose Us */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">لماذا تختار ShopWave</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm">
            <FontAwesomeIcon icon={faTruckFast} className="text-3xl text-indigo-600 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">شحن سريع ومجاني</h3>
              <p className="text-gray-600">شحن مجاني للطلبات التي تزيد عن 50$. نوصل الطلبات خلال 3–5 أيام عمل.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm">
            <FontAwesomeIcon icon={faRotateLeft} className="text-3xl text-indigo-600 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">إرجاع خلال 30 يومًا</h3>
              <p className="text-gray-600">غير راضٍ؟ يمكنك إرجاع أي منتج خلال 30 يومًا واسترداد المبلغ بالكامل — بدون أسئلة.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm">
            <FontAwesomeIcon icon={faGift} className="text-3xl text-indigo-600 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">مكافآت الولاء</h3>
              <p className="text-gray-600">اكسب نقاطًا مع كل عملية شراء وافتح خصومات حصرية وإمكانية الوصول المبكر.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team (Placeholder) */}
      <section className="bg-indigo-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">فريق العمل</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            نحن مجموعة متنوعة من الحالمين والمنفذين وحلالي المشكلات الذين يؤمنون بقوة التصميم الجيد.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 bg-indigo-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <FontAwesomeIcon icon={faSmile} className="text-5xl text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold">عضو الفريق {i}</h3>
                <p className="text-indigo-600">مؤسس مشارك</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
            <div className="text-4xl font-bold text-indigo-600">5+</div>
            <div className="text-gray-600">سنوات من العمل</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600">50k+</div>
            <div className="text-gray-600">عملاء راضون</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600">10k+</div>
            <div className="text-gray-600">منتجات</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-600">100+</div>
            <div className="text-gray-600">شركات شريكة</div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-indigo-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">هل أنت مستعد لاكتشاف مفضلاتك الجديدة؟</h2>
          <p className="text-xl mb-8 opacity-90">تصفح مجموعتنا وانضم إلى آلاف العملاء الراضين.</p>
          <Link to="/">
                <button className="bg-white text-indigo-600 font-semibold py-3 px-8 rounded-full text-lg hover:bg-indigo-400 transition shadow-lg cursor-pointer">
                    تسوق الآن
                </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;