import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Garment } from '../../components/garment/Garment';
import { FABRIC_TYPES, COLOR_PALETTES } from '../../components/garment/fabrics';
import { EMBROIDERY_TYPES } from '../../components/garment/embroidery';
import { aiService } from '../../services/ai';
import { useVoice, SUPPORTED_VOICE_LANGS } from '../../hooks/useVoice';
import { useWishlist } from '../../store/useWishlist';
import { useUI } from '../../store/useUI';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Modal } from '../../components/Modal';
import { NeedleLoader } from '../../components/NeedleLoader';
import {
  Wand2,
  Mic,
  MicOff,
  Upload,
  Heart,
  Camera,
  Clock,
  ArrowRight,
  Gift,
  Zap,
} from 'lucide-react';

export const StudioPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useUI();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();

  const prefill = location.state?.prefill || {};

  // Active tab keeps the UI super calm: one step at a time
  const [stepTab, setStepTab] = useState('describe'); // 'describe' | 'customize' | 'finish'

  // Prompt state
  const [prompt, setPrompt] = useState(
    prefill.prompt || 'Pastel pink anarkali for mehendi with gota patti'
  );
  const [voiceLang, setVoiceLang] = useState('en-IN');
  const [occasion, setOccasion] = useState(prefill.occasion || 'Mehendi');
  const [refImage, setRefImage] = useState(prefill.image || null);

  // Outfit customization state
  const [garmentType, setGarmentType] = useState(prefill.type || 'lehenga');
  const [colour, setColour] = useState(prefill.colour || '#D9718A');
  const [fabric, setFabric] = useState(prefill.fabric || 'silk');
  const [neckline, setNeckline] = useState(prefill.neckline || 'sweetheart');
  const [sleeve, setSleeve] = useState(prefill.sleeve || 'elbow');
  const [embroidery, setEmbroidery] = useState(prefill.embroidery || 'heavy-zari');
  const [dupatta, setDupatta] = useState(true);
  const [express, setExpress] = useState(false);
  const [giftMode, setGiftMode] = useState(false);

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState([]);
  const [selectedResultId, setSelectedResultId] = useState(null);

  // Camera try-on modal
  const [arOpen, setArOpen] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [arScale, setArScale] = useState(1);
  const videoRef = useRef(null);

  const { isListening, transcript, startListening, stopListening } = useVoice({
    lang: voiceLang,
    onResult: (text) => setPrompt(text),
  });

  useEffect(() => {
    if (transcript) setPrompt(transcript);
  }, [transcript]);

  const fabricMultiplier = FABRIC_TYPES[fabric]?.priceMultiplier || 1.2;
  const embroideryCost = EMBROIDERY_TYPES[embroidery]?.priceOffset || 2500;
  const baseCost =
    garmentType === 'blouse' ? 3500 : garmentType === 'sherwani' ? 16000 : 12000;
  let estimatedTotal = Math.round(baseCost * fabricMultiplier + embroideryCost);
  if (express) estimatedTotal = Math.round(estimatedTotal * 1.25);
  const estimatedDays = express ? 6 : garmentType === 'blouse' ? 5 : 9;

  const selectCard = (card) => {
    setSelectedResultId(card.id);
    setGarmentType(card.silhouetteType);
    setColour(card.colour);
    setFabric(card.fabric);
    setNeckline(card.neckline);
    setSleeve(card.sleeve);
    setEmbroidery(card.embroidery);
    setDupatta(card.dupatta !== false);
  };

  const handleGenerate = async (overridePrompt) => {
    const query = typeof overridePrompt === 'string' ? overridePrompt : prompt;
    setIsGenerating(true);
    try {
      const generatedCards = await aiService.generateDesigns(query, refImage);
      setResults(generatedCards);
      if (generatedCards.length > 0) {
        selectCard(generatedCards[0]);
      }
      addToast({ title: '4 designs ready!', message: 'Tap any design below to preview it.', type: 'success' });
    } catch {
      addToast({ title: 'Could not generate designs', message: 'Please try again.', type: 'error' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setRefImage(reader.result);
      addToast({ title: 'Photo added', message: file.name, type: 'success' });
    };
    reader.readAsDataURL(file);
  };

  const openArTryOn = async () => {
    setArOpen(true);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        setCameraStream(stream);
        if (videoRef.current) videoRef.current.srcObject = stream;
      }
    } catch {
      // fallback preview shown
    }
  };

  const closeArTryOn = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
    }
    setArOpen(false);
  };

  const currentDesignSnapshot = {
    type: garmentType,
    colour,
    colorName: COLOR_PALETTES.find((c) => c.hex === colour)?.name || 'Custom Color',
    fabric,
    neckline,
    sleeve,
    embroidery,
    dupatta,
    occasion,
    price: estimatedTotal,
    express,
    giftMode,
  };

  const handleFindTailor = () => {
    navigate('/app/tailors', {
      state: {
        activeDesign: currentDesignSnapshot,
        budget: estimatedTotal,
        occasion,
      },
    });
  };

  const handleWishlistToggle = () => {
    const activeItem = {
      id: selectedResultId || `design-${garmentType}-${colour}-${fabric}`,
      title: `${currentDesignSnapshot.colorName} ${garmentType.charAt(0).toUpperCase() + garmentType.slice(1)}`,
      design: currentDesignSnapshot,
      price: estimatedTotal,
    };

    if (isWishlisted(activeItem.id)) {
      removeFromWishlist(activeItem.id);
      addToast({ title: 'Removed from saved designs', type: 'info' });
    } else {
      addToWishlist(activeItem);
      addToast({ title: 'Saved!', message: 'Find it anytime under Saved designs.', type: 'success' });
    }
  };

  const isSaved = isWishlisted(selectedResultId || `design-${garmentType}-${colour}-${fabric}`);

  return (
    <div className="space-y-8">
      {/* Simple Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">
            Design your outfit
          </h1>
          <p className="text-sm text-plum-soft mt-1">
            Follow the 3 simple steps on the right, then send it to a tailor.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            icon={Heart}
            onClick={handleWishlistToggle}
          >
            {isSaved ? 'Saved' : 'Save'}
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
            onClick={handleFindTailor}
          >
            Find a tailor
          </Button>
        </div>
      </div>

      {/* Calm 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Clean Preview Stage */}
        <div className="lg:col-span-5">
          <Card className="p-6 flex flex-col items-center space-y-4">
            <div className="w-full flex items-center justify-between">
              <span className="text-sm font-medium text-plum capitalize">
                {garmentType} · {FABRIC_TYPES[fabric]?.name}
              </span>
              <Button variant="ghost" size="sm" icon={Camera} onClick={openArTryOn}>
                Try on
              </Button>
            </div>

            <div className="w-full max-w-[290px] aspect-[3/4.6] flex items-center justify-center rounded-2xl bg-cream border border-plum/5">
              {isGenerating ? (
                <NeedleLoader text="Creating your designs..." />
              ) : (
                <Garment
                  type={garmentType}
                  colour={colour}
                  fabric={fabric}
                  neckline={neckline}
                  sleeve={sleeve}
                  embroidery={embroidery}
                  dupatta={dupatta}
                />
              )}
            </div>

            <div className="w-full pt-3 border-t border-plum/10 flex items-center justify-between text-sm">
              <span className="text-plum-soft flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                About {estimatedDays} days
              </span>
              <span className="font-semibold text-plum">
                {giftMode ? 'Price hidden' : `₹${estimatedTotal.toLocaleString('en-IN')}`}
              </span>
            </div>
          </Card>
        </div>

        {/* RIGHT: Focused Step-by-Step Controls */}
        <div className="lg:col-span-7">
          <Card className="p-6 space-y-6">
            {/* Simple 3-Step Tabs */}
            <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-cream border border-plum/10">
              {[
                { id: 'describe', label: '1. Describe' },
                { id: 'customize', label: '2. Customize' },
                { id: 'finish', label: '3. Finish' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setStepTab(t.id)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    stepTab === t.id
                      ? 'bg-white text-plum shadow-sm'
                      : 'text-plum-soft hover:text-plum'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Step 1: Describe */}
            {stepTab === 'describe' && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-plum">
                      Tell us what you want
                    </label>
                    <select
                      value={voiceLang}
                      onChange={(e) => setVoiceLang(e.target.value)}
                      aria-label="Voice language"
                      className="text-xs bg-cream border border-plum/15 rounded-lg px-2.5 py-1 text-plum focus:outline-none"
                    >
                      {SUPPORTED_VOICE_LANGS.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <textarea
                    rows={3}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Example: Red silk lehenga with gold border for wedding"
                    className="w-full p-3.5 rounded-xl border border-plum/20 bg-white text-sm text-plum focus:outline-none focus:ring-2 focus:ring-rose-deep/30"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={isListening ? MicOff : Mic}
                      onClick={isListening ? stopListening : startListening}
                    >
                      {isListening ? 'Stop mic' : 'Use voice'}
                    </Button>

                    <label className="inline-flex items-center gap-1.5 text-sm text-plum-soft hover:text-plum cursor-pointer px-3 py-1.5 rounded-lg border border-plum/15 bg-white">
                      <Upload className="w-4 h-4" />
                      <span>{refImage ? 'Change photo' : 'Add photo'}</span>
                      <input type="file" accept="image/*" onChange={handleRefImageUpload} className="hidden" />
                    </label>
                  </div>
                </div>

                {/* Simple Prompt Ideas */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-plum-soft">Try an example:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'bridal red lehenga with gold zari',
                      'pastel pink anarkali for mehendi',
                      "men's ivory sherwani",
                    ].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => {
                          setPrompt(chip);
                          handleGenerate(chip);
                        }}
                        className="text-xs px-3 py-1.5 rounded-full bg-cream border border-plum/15 text-plum hover:bg-blush/40 transition-colors"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    variant="primary"
                    size="md"
                    icon={Wand2}
                    isLoading={isGenerating}
                    onClick={() => handleGenerate()}
                    className="flex-1"
                  >
                    Generate 4 ideas
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setStepTab('customize')}
                    icon={ArrowRight}
                    iconPosition="right"
                  >
                    Next: Customize
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Customize */}
            {stepTab === 'customize' && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-plum">Outfit type</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'lehenga', label: 'Lehenga' },
                      { id: 'anarkali', label: 'Anarkali' },
                      { id: 'kurta', label: 'Kurta Set' },
                      { id: 'sherwani', label: 'Sherwani' },
                      { id: 'blouse', label: 'Blouse' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setGarmentType(item.id)}
                        className={`px-3.5 py-2 rounded-lg text-sm border transition-colors ${
                          garmentType === item.id
                            ? 'bg-rose-deep text-white border-rose-deep'
                            : 'bg-white border-plum/15 text-plum hover:bg-cream'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-plum">Color</label>
                  <div className="flex flex-wrap gap-2.5">
                    {COLOR_PALETTES.map((pal) => (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setColour(pal.hex)}
                        title={pal.name}
                        aria-label={pal.name}
                        className={`w-8 h-8 rounded-full border-2 transition-transform ${
                          colour === pal.hex
                            ? 'border-plum scale-110'
                            : 'border-white shadow-sm'
                        }`}
                        style={{ backgroundColor: pal.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-plum mb-1.5">Fabric</label>
                    <select
                      value={fabric}
                      onChange={(e) => setFabric(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-white border border-plum/20 text-sm text-plum focus:outline-none"
                    >
                      {Object.values(FABRIC_TYPES).map((f) => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-plum mb-1.5">Work / Border</label>
                    <select
                      value={embroidery}
                      onChange={(e) => setEmbroidery(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-white border border-plum/20 text-sm text-plum focus:outline-none"
                    >
                      {Object.values(EMBROIDERY_TYPES).map((emb) => (
                        <option key={emb.id} value={emb.id}>
                          {emb.name} (+₹{emb.priceOffset.toLocaleString('en-IN')})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-plum mb-1.5">Neckline</label>
                    <select
                      value={neckline}
                      onChange={(e) => setNeckline(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-white border border-plum/20 text-sm text-plum focus:outline-none"
                    >
                      <option value="sweetheart">Sweetheart</option>
                      <option value="boat">Boat Neck</option>
                      <option value="mandarin">Mandarin Collar</option>
                      <option value="deep-v">Deep V</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-plum mb-1.5">Sleeves</label>
                    <select
                      value={sleeve}
                      onChange={(e) => setSleeve(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-white border border-plum/20 text-sm text-plum focus:outline-none"
                    >
                      <option value="sleeveless">Sleeveless</option>
                      <option value="cap">Short / Cap</option>
                      <option value="elbow">Elbow Length</option>
                      <option value="full">Full Sleeve</option>
                      <option value="bell">Bell Sleeve</option>
                    </select>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-sm text-plum cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dupatta}
                    onChange={(e) => setDupatta(e.target.checked)}
                    className="rounded accent-rose-deep"
                  />
                  Include matching dupatta
                </label>

                <div className="flex justify-between pt-2">
                  <Button variant="ghost" size="sm" onClick={() => setStepTab('describe')}>
                    Back
                  </Button>
                  <Button variant="primary" size="md" onClick={() => setStepTab('finish')} icon={ArrowRight} iconPosition="right">
                    Next: Price & Save
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Price & Save */}
            {stepTab === 'finish' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-plum mb-1.5">Occasion</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-plum/20 text-sm text-plum focus:outline-none"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Sangeet">Sangeet</option>
                    <option value="Mehendi">Mehendi</option>
                    <option value="Reception">Reception</option>
                    <option value="Festive">Festival / Puja</option>
                  </select>
                </div>

                <div className="space-y-3 p-4 rounded-xl bg-cream border border-plum/10">
                  <label className="flex items-center justify-between text-sm text-plum cursor-pointer">
                    <span className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-rose-deep" />
                      Fast delivery (+25%)
                    </span>
                    <input
                      type="checkbox"
                      checked={express}
                      onChange={(e) => setExpress(e.target.checked)}
                      className="rounded accent-rose-deep"
                    />
                  </label>

                  <label className="flex items-center justify-between text-sm text-plum cursor-pointer pt-2 border-t border-plum/10">
                    <span className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-amber-700" />
                      Gift mode (hide price)
                    </span>
                    <input
                      type="checkbox"
                      checked={giftMode}
                      onChange={(e) => setGiftMode(e.target.checked)}
                      className="rounded accent-amber-600"
                    />
                  </label>
                </div>

                <div className="p-5 rounded-xl bg-[#FFF5F7] border border-blush flex items-center justify-between">
                  <div>
                    <p className="text-xs text-plum-soft">Estimated total</p>
                    <p className="font-fraunces text-2xl text-plum">
                      {giftMode ? 'Price hidden' : `₹${estimatedTotal.toLocaleString('en-IN')}`}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-plum-soft">Ready in</p>
                    <p className="text-base font-medium text-plum">~{estimatedDays} days</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Button variant="secondary" size="md" icon={Heart} onClick={handleWishlistToggle}>
                    {isSaved ? 'Saved' : 'Save design'}
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={handleFindTailor}
                    className="flex-1"
                  >
                    Find a tailor for this
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Generated 4 Designs */}
      {results.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-fraunces text-xl text-plum">
            Pick an idea to preview
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {results.map((card) => {
              const isSelected = selectedResultId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => selectCard(card)}
                  className={`text-left rounded-2xl bg-white p-4 border transition-colors ${
                    isSelected ? 'border-2 border-rose-deep' : 'border-plum/10 hover:border-blush'
                  }`}
                >
                  <div className="aspect-[3/4] bg-cream rounded-xl mb-3 flex items-center justify-center overflow-hidden">
                    <Garment
                      type={card.silhouetteType}
                      colour={card.colour}
                      fabric={card.fabric}
                      neckline={card.neckline}
                      sleeve={card.sleeve}
                      embroidery={card.embroidery}
                      dupatta={card.dupatta}
                      width={160}
                      height={220}
                    />
                  </div>
                  <p className="font-medium text-sm text-plum truncate">{card.title}</p>
                  <p className="text-xs text-plum-soft mt-0.5">
                    ₹{card.price.toLocaleString('en-IN')}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Simple Try-On Modal */}
      <Modal
        isOpen={arOpen}
        onClose={closeArTryOn}
        title="Virtual try-on"
        subtitle="Preview the outfit on camera or adjust its size."
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-plum/90 flex items-center justify-center">
            <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover" />
            {!cameraStream && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center bg-plum/80">
                <Camera className="w-8 h-8 text-blush mb-2" />
                <p className="text-sm">Camera preview unavailable — showing mannequin preview.</p>
              </div>
            )}
            <div style={{ transform: `scale(${arScale})` }} className="relative z-10 opacity-85">
              <Garment
                type={garmentType}
                colour={colour}
                fabric={fabric}
                neckline={neckline}
                sleeve={sleeve}
                embroidery={embroidery}
                dupatta={dupatta}
                width={200}
                height={300}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-plum font-medium">Size:</span>
            <input
              type="range"
              min="0.7"
              max="1.3"
              step="0.05"
              value={arScale}
              onChange={(e) => setArScale(parseFloat(e.target.value))}
              className="flex-1 accent-rose-deep"
            />
            <span className="text-plum-soft w-12 text-right">{Math.round(arScale * 100)}%</span>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={closeArTryOn}>Close</Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                closeArTryOn();
                handleFindTailor();
              }}
            >
              Find a tailor
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
